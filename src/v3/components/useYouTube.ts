import { useCallback, useEffect, useRef, useState } from 'react';

/** The bits of the YouTube IFrame Player API that the brand film uses. */
type YTPlayer = {
  playVideo(): void;
  pauseVideo(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  mute(): void;
  unMute(): void;
  isMuted(): boolean;
  getCurrentTime(): number;
  getDuration(): number;
  getVideoLoadedFraction(): number;
  loadModule(name: string): void;
  unloadModule(name: string): void;
  destroy(): void;
};

declare global {
  interface Window {
    YT?: { Player: new (el: HTMLElement, options: object) => YTPlayer; PlayerState: Record<string, number> };
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiReady: Promise<void> | null = null;
function loadApi() {
  if (window.YT?.Player) return Promise.resolve();
  apiReady ??= new Promise((resolve) => {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      resolve();
    };
    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(script);
  });
  return apiReady;
}

export type FilmState = {
  playing: boolean;
  muted: boolean;
  current: number;
  duration: number;
  buffered: number;
};

/**
 * A chromeless YouTube player (the site draws its own controls). The iframe is created on
 * the first play, so the page doesn't load YouTube until someone asks for the film.
 */
export function useYouTube(videoId: string, onEnded: () => void) {
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const endedRef = useRef(onEnded);
  endedRef.current = onEnded;
  const [state, setState] = useState<FilmState>({ playing: false, muted: false, current: 0, duration: 0, buffered: 0 });

  const read = useCallback(() => {
    const p = playerRef.current;
    if (!p) return;
    setState((s) => ({
      ...s,
      muted: p.isMuted(),
      current: p.getCurrentTime() || 0,
      duration: p.getDuration() || s.duration,
      buffered: p.getVideoLoadedFraction() || 0,
    }));
  }, []);

  // Progress while playing
  useEffect(() => {
    if (!state.playing) return;
    const id = window.setInterval(read, 250);
    return () => window.clearInterval(id);
  }, [state.playing, read]);

  useEffect(() => () => playerRef.current?.destroy(), []);

  const play = useCallback(async () => {
    if (playerRef.current) {
      playerRef.current.playVideo();
      return;
    }
    await loadApi();
    const host = hostRef.current;
    if (!host || !window.YT) return;
    const mount = document.createElement('div');
    host.appendChild(mount);
    playerRef.current = new window.YT.Player(mount, {
      videoId,
      playerVars: { autoplay: 1, controls: 0, rel: 0, playsinline: 1, modestbranding: 1, iv_load_policy: 3, disablekb: 1, fs: 0 },
      events: {
        onReady: (e: { target: YTPlayer }) => {
          e.target.playVideo();
          read();
        },
        onStateChange: (e: { data: number }) => {
          const S = window.YT!.PlayerState;
          if (e.data === S.PLAYING) setState((s) => ({ ...s, playing: true }));
          if (e.data === S.PAUSED) setState((s) => ({ ...s, playing: false }));
          if (e.data === S.ENDED) {
            // Back to the start, held paused under the thumbnail, so YouTube's end screen
            // never shows and the next Play starts from the beginning
            const p = playerRef.current;
            p?.seekTo(0, true);
            p?.pauseVideo();
            setState((s) => ({ ...s, playing: false, current: 0 }));
            endedRef.current();
            return;
          }
          read();
        },
      },
    });
  }, [videoId, read]);

  const controls = {
    play,
    pause: () => playerRef.current?.pauseVideo(),
    toggleMute: () => {
      const p = playerRef.current;
      if (!p) return;
      if (p.isMuted()) p.unMute();
      else p.mute();
      setState((s) => ({ ...s, muted: !s.muted }));
    },
    seek: (seconds: number) => {
      playerRef.current?.seekTo(Math.max(0, seconds), true);
      setState((s) => ({ ...s, current: Math.max(0, seconds) }));
    },
    captions: (on: boolean) => {
      const p = playerRef.current;
      if (!p) return;
      if (on) p.loadModule('captions');
      else p.unloadModule('captions');
    },
  };

  return { hostRef, state, controls };
}
