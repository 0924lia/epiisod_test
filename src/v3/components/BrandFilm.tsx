import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import { gsap, ScrollTrigger, scrollToY, useGSAP } from '../../lib/smoothScroll';
import poster from '../assets/home/video-poster.jpg';
import Icon from './Icon';
import PlayButton from './PlayButton';
import SectionHeading from './SectionHeading';
import { useYouTube } from './useYouTube';
import './BrandFilm.css';

/** Placeholder film until the brand video is ready (YouTube). */
export const VIDEO_ID = 'iVV4pynBL5Y';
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
/** grow: the square the film starts as (px), and the scroll its opening is spread over */
const GROW_SQUARE = { desktop: 384, phone: 200 };

/**
 * grow (EPIISOD 2.0 global-homepage, 148:9764 → video-full 156:12161): under the serif
 * "Live well, study better" heading, the film is a 384px square with its Play button. It
 * opens as it scrolls in, from the square coming up the screen to the card reaching the
 * middle, evenly into the 1200 × 674 card, the photo easing from fitting the square to
 * filling the card; the heading above fades away as the card's own (white) one fades in.
 * Pressing Play before it's fully open scrolls on to where it is, so it opens out as the
 * film starts.
 */
export default function BrandFilm({ grow = false }: { grow?: boolean }) {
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
      if (!section || grow) return;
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

  // grow: the opening's ScrollTrigger, so Play can scroll on to where the card is fully open
  const growRef = useRef<ScrollTrigger | null>(null);

  // grow: the square opens into the card as it scrolls in
  useGSAP(
    () => {
      const section = sectionRef.current;
      const frame = frameRef.current;
      if (!section || !frame || !grow) return;
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const phone = () => window.matchMedia('(max-width: 767px)').matches;
        const square = () => Math.min(GROW_SQUARE[phone() ? 'phone' : 'desktop'], frame.clientWidth, frame.clientHeight);
        // The card's centre within the section (offsets ignore transforms, so it's stable)
        const centre = () => {
          let top = 0;
          for (let n: HTMLElement | null = frame; n && n !== section; n = n.offsetParent as HTMLElement | null) top += n.offsetTop;
          return top + frame.offsetHeight / 2;
        };
        const tl = gsap.timeline({
            // Eases out: it answers the first scroll at once, then settles as it opens
            defaults: { ease: 'power2.out', duration: 1 },
            scrollTrigger: {
              trigger: section,
              // From the square's top coming up over the bottom of the screen to the card's
              // centre reaching the middle: it opens as it scrolls in, no hold
              start: () => `top+=${centre() - square() / 2} bottom`,
              end: () => `top+=${centre()} center`,
              // A light catch-up: smooth, without lagging behind the scroll
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          });
        tl
          // The clip on the frame itself (not a CSS variable on the section, which would
          // restyle everything inside it every frame)
          .fromTo(
            frame,
            {
              clipPath: () => {
                const y = (frame.clientHeight - square()) / 2;
                const x = (frame.clientWidth - square()) / 2;
                return `inset(${y}px ${x}px ${y}px ${x}px round 16px)`;
              },
            },
            { clipPath: 'inset(0px 0px 0px 0px round 16px)' },
            0,
          )
          .fromTo('.v3-film__poster', { scale: () => square() / frame.clientHeight }, { scale: 1 }, 0)
          .fromTo('.v3-film__intro', { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.4, ease: 'power1.in' }, 0)
          .fromTo('.v3-film__title .section-heading', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, ease: 'power1.out' }, 0.6);
        growRef.current = tl.scrollTrigger ?? null;
        return () => {
          growRef.current = null;
        };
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
    // grow: pressed before the card is fully open, the page glides on to where it is, so it
    // opens out while the film starts
    const hold = growRef.current;
    if (hold) {
      const open = hold.end;
      if (window.scrollY < open - 2) scrollToY(open);
    }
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
    <section ref={sectionRef} className={`v3-film v3-paper${grow ? ' v3-film--grow' : ''}`} aria-label="Brand film">
      {/* grow: the heading over the square (Figma 156:12022); fades as the card opens */}
      {grow && (
        <div className="v3-film__intro">
          <SectionHeading
            align="center"
            serif
            eyebrow="Make it yours"
            headline={
              <>
                Live well, <em className="v3-film__accent">study better</em>
              </>
            }
          />
        </div>
      )}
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
            <SectionHeading align="center" surface="dark" serif={grow} eyebrow="Make it yours" headline={<>Live well, <em>study better</em></>} />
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
