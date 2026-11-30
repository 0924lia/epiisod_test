import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/smoothScroll';
import poster from '../assets/home/video-poster.jpg';
import Icon from './Icon';
import PlayButton from './PlayButton';
import SectionHeading from './SectionHeading';
import { useYouTube } from './useYouTube';
import './BrandFilm.css';

/** Placeholder film until the brand video is ready (YouTube). */
const VIDEO_ID = 'iVV4pynBL5Y';
/** Scroll (share of the screen height) over which the card opens to full screen. */
const EXPAND = 0.35;
/** Controls fade out after this long without pointer movement while playing (ms). */
const IDLE = 2500;

const clock = (s: number) => {
  const t = Math.max(0, Math.floor(s));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
};

/**
 * Figma: video (34:11465) and its states: initial (34:11413), full screen (34:11484),
 * playing (34:11896) and paused (34:12097).
 *
 * The film starts as a portrait card on the paper background and opens quickly to fill the
 * screen as the page scrolls. It then stays put: the next section slides up over it, so the
 * film reads as a fixed background. Play starts the film in place with the glass controls
 * bar; pausing brings back the tint, heading and Play button over the paused frame.
 */
export default function BrandFilm() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  /** The film has actually played (not just loading), so its frame can show when paused */
  const [hasPlayed, setHasPlayed] = useState(false);
  const [captions, setCaptions] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [idle, setIdle] = useState(false);
  const [scrubbing, setScrubbing] = useState(false);
  // At the end the film returns to its thumbnail (title and Play button back over it)
  const { hostRef, state, controls } = useYouTube(VIDEO_ID, () => {
    if (document.fullscreenElement) document.exitFullscreen();
    setStarted(false);
    setHasPlayed(false);
  });

  // Card → full screen, scrubbed with the scroll
  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          section,
          { '--p': 0 },
          {
            '--p': 1,
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: section,
              start: 'top 40%',
              end: () => `top+=${window.innerHeight * EXPAND} top`,
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    },
    { scope: sectionRef },
  );

  // Pause once the next section has mostly covered the film (or before it's reached)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 50%',
      end: 'bottom 50%',
      onLeave: controls.pause,
      onLeaveBack: controls.pause,
    });
    return () => trigger.kill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Controls hide after a pause in pointer movement while playing
  const idleTimer = useRef(0);
  const wake = useCallback(() => {
    setIdle(false);
    window.clearTimeout(idleTimer.current);
    idleTimer.current = window.setTimeout(() => setIdle(true), IDLE);
  }, []);
  useEffect(() => {
    if (state.playing) wake();
    else setIdle(false);
    return () => window.clearTimeout(idleTimer.current);
  }, [state.playing, wake]);

  useEffect(() => {
    if (state.playing) setHasPlayed(true);
  }, [state.playing]);

  // The navigation, booking bar and chat launcher step aside while the film plays
  useEffect(() => {
    document.documentElement.classList.toggle('v3-film-playing', state.playing);
    return () => document.documentElement.classList.remove('v3-film-playing');
  }, [state.playing]);

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === frameRef.current);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const start = () => {
    setStarted(true);
    controls.play();
    frameRef.current?.focus({ preventScroll: true });
  };
  const togglePlay = () => (state.playing ? controls.pause() : start());
  const toggleCaptions = () => {
    controls.captions(!captions);
    setCaptions(!captions);
  };
  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else frameRef.current?.requestFullscreen?.();
  };

  // Keyboard (while the film has focus): Space play/pause, M mute, F fullscreen, C captions, ←/→ 5s
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!started) return;
    const key = e.key.toLowerCase();
    if (key === ' ' || key === 'k') togglePlay();
    else if (key === 'm') controls.toggleMute();
    else if (key === 'f') toggleFullscreen();
    else if (key === 'c') toggleCaptions();
    else if (key === 'arrowleft') controls.seek(state.current - 5);
    else if (key === 'arrowright') controls.seek(state.current + 5);
    else return;
    e.preventDefault();
    wake();
  };

  // Scrubber: click or drag along the bar
  const seekFrom = (e: ReactPointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const f = Math.min(1, Math.max(0, (e.clientX - box.left) / box.width));
    controls.seek(f * state.duration);
  };

  const played = state.duration ? state.current / state.duration : 0;
  const paused = started && !state.playing;

  return (
    <section ref={sectionRef} className="v3-film v3-paper" aria-label="Brand film">
      <div className="v3-film__sticky">
        <div
          ref={frameRef}
          className={`v3-film__frame${started ? ' is-started' : ''}${hasPlayed ? ' has-played' : ''}${state.playing ? ' is-playing' : ''}${
            idle ? ' is-idle' : ''
          }`}
          tabIndex={-1}
          onPointerMove={state.playing ? wake : undefined}
          onKeyDown={onKeyDown}
        >
          <img className="v3-film__poster" src={poster} alt="" />
          <div ref={hostRef} className="v3-film__player" aria-hidden={!started} />
          {/* Click the playing film to pause it */}
          {state.playing && <button type="button" className="v3-film__hit" aria-label="Pause video" onClick={controls.pause} />}
          <div className="v3-film__tint" aria-hidden />

          <div className="v3-film__title">
            <SectionHeading align="center" surface="dark" eyebrow="Make it yours" headline={<>Live well, <em>study better</em></>} />
            <PlayButton onClick={start} />
          </div>

          {/* Figma: Video controls (Desktop / Mobile) */}
          {started && (
            <div className={`v3-controls${paused ? ' is-paused' : ''}`} role="group" aria-label="Video controls">
              <button type="button" className="v3-controls__btn" aria-label={state.playing ? 'Pause video' : 'Play video'} onClick={togglePlay}>
                <Icon name={state.playing ? 'pause' : 'play'} size={24} />
              </button>
              <button type="button" className="v3-controls__btn v3-controls__sound" aria-label={state.muted ? 'Unmute' : 'Mute'} onClick={controls.toggleMute}>
                <Icon name={state.muted ? 'speakerSlash' : 'speakerHigh'} size={24} />
              </button>
              <p className="type-body-sm v3-controls__time">
                <span>{clock(state.current)}</span>
                <span className="v3-controls__duration"> / {clock(state.duration)}</span>
              </p>
              <div
                className={`v3-controls__progress${scrubbing ? ' is-active' : ''}`}
                role="slider"
                tabIndex={0}
                aria-label="Seek"
                aria-valuemin={0}
                aria-valuemax={Math.round(state.duration)}
                aria-valuenow={Math.round(state.current)}
                aria-valuetext={`${clock(state.current)} of ${clock(state.duration)}`}
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  setScrubbing(true);
                  seekFrom(e);
                }}
                onPointerMove={(e) => scrubbing && seekFrom(e)}
                onPointerUp={() => setScrubbing(false)}
                onPointerCancel={() => setScrubbing(false)}
                style={{ '--played': played, '--buffered': state.buffered } as CSSProperties}
              >
                <span className="v3-controls__remaining">
                  <span className="v3-controls__buffered" />
                </span>
                <span className="v3-controls__played" />
                <span className="v3-controls__handle" />
              </div>
              <button
                type="button"
                className={`v3-controls__btn v3-controls__cc${captions ? ' is-on' : ''}`}
                aria-label="Captions"
                aria-pressed={captions}
                onClick={toggleCaptions}
              >
                <Icon name="closedCaptioning" size={24} />
              </button>
              <button type="button" className="v3-controls__btn" aria-label={fullscreen ? 'Exit full screen' : 'Full screen'} onClick={toggleFullscreen}>
                <Icon name={fullscreen ? 'cornersIn' : 'cornersOut'} size={24} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
