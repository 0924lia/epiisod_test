import { useEffect, useRef, useState } from 'react';
import r1 from '../../assets/about-b/reel-1.jpg';
import r2 from '../../assets/about-b/reel-2.jpg';
import r3 from '../../assets/about-b/reel-3.jpg';
import r4 from '../../assets/about-b/reel-4.jpg';
import r5 from '../../assets/about-b/reel-5.jpg';
import r6 from '../../assets/about-b/reel-6.jpg';
import r7 from '../../assets/about-b/reel-7.jpg';
import v1 from '../../assets/about-b/reel-1.mp4';
import v2 from '../../assets/about-b/reel-2.mp4';
import v3 from '../../assets/about-b/reel-3.mp4';
import v4 from '../../assets/about-b/reel-4.mp4';
import v5 from '../../assets/about-b/reel-5.mp4';
import v6 from '../../assets/about-b/reel-6.mp4';
import v7 from '../../assets/about-b/reel-7.mp4';
import play from '../../assets/about-b/play.svg';
import Icon from '../Icon';
import type { IconName } from '../Icon';
import { useCarouselGestures, useLoop } from '../LoopCarousel';
import SectionHeading from '../SectionHeading';
import './LifeReels.css';

/** EPIISOD's Instagram reels: the cover, the video, what it's about (for screen readers) and the post */
const REELS = [
  { cover: r4, video: v4, label: 'Could this be your new home?', post: 'https://www.instagram.com/p/DgOHKN1yVGm/' },
  { cover: r1, video: v1, label: 'This or that? We asked our residents', post: 'https://www.instagram.com/p/DgFBztvhMz6/' },
  { cover: r2, video: v2, label: "Sydney's apartment hunting, part 3", post: 'https://www.instagram.com/p/DggSZELycYj/' },
  {
    cover: r3,
    video: v3,
    label: "Unboxing Sydney's cosiest hidden study and coffee shop",
    post: 'https://www.instagram.com/p/DggC-NMhXjc/',
  },
  { cover: r5, video: v5, label: 'Sauna day at home', post: 'https://www.instagram.com/p/DfmIYMAzFIH/' },
  { cover: r6, video: v6, label: 'Halloween at Macquarie Park', post: 'https://www.instagram.com/p/Dam8WGoCDvP/' },
  {
    cover: r7,
    video: v7,
    label: "What's your favourite Aussie slang? We asked our staff",
    post: 'https://www.instagram.com/p/DZ88t5JCr3v/',
  },
];

const SOCIAL: { name: IconName; label: string }[] = [
  { name: 'facebook', label: 'Facebook' },
  { name: 'instagram', label: 'Instagram' },
  { name: 'tiktok', label: 'TikTok' },
  { name: 'youtube', label: 'YouTube' },
];

/**
 * Figma: About (version B), #LifeAtEPIISOD (222:12790). EPIISOD's reels in a row, the one
 * in the middle seen through a phone that stays put, its screen turning like a cube from
 * one reel to the next (as Instagram Stories do) while the faded reels slide behind it: progress bars along the
 * top. Until someone presses Play the covers move on every few seconds; once they do, the
 * reel plays in the phone with sound, its bar following the video, and the next one plays
 * when it ends. Tap the video to pause; Instagram sits top left, sound top right. Arrows,
 * swipe, drag or a click on a faded reel move the row.
 */
export default function LifeReels() {
  // Two rounds of the reels, so the one wrapping from one end to the other always jumps
  // well off screen
  const ring = [...REELS, ...REELS];
  const { active, setActive, step, offsets, styleOf, swipe } = useLoop(ring.length, REELS.length);
  const stageRef = useRef<HTMLDivElement>(null);
  useCarouselGestures(stageRef, step);
  const current = active % REELS.length;
  const now = REELS[current];

  // The story only plays while the row is on screen and nobody is hovering or focused in it
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const playing = inView && !held;

  // Watching: someone pressed Play, so the reels play as videos from here on
  const [watching, setWatching] = useState(false);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const fillRef = useRef<HTMLElement>(null);

  // A new reel starts playing; scrolling the row away pauses it
  useEffect(() => setPaused(false), [active]);
  useEffect(() => {
    if (!inView) setPaused(true);
  }, [inView]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = muted;
    if (paused) v.pause();
    else v.play().catch(() => setPaused(true));
  }, [watching, paused, muted, active]);

  // The current bar follows the video
  useEffect(() => {
    if (!watching) return;
    let raf = 0;
    const tick = () => {
      const v = videoRef.current;
      if (v && fillRef.current && v.duration) fillRef.current.style.transform = `scaleX(${v.currentTime / v.duration})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [watching, active]);

  return (
    <section className="v3-reels v3-section" aria-labelledby="v3-reels-title">
      <div className="v3-page v3-reels__page">
        <SectionHeading
          serif
          align="center"
          headline={
            <span id="v3-reels-title">
              #<em>Life</em>AtEPIISOD
            </span>
          }
        />

        <div className="v3-reels__follow">
          <p className="type-nav v3-reels__follow-title">Follow us</p>
          <ul className="v3-reels__social">
            {SOCIAL.map((s) => (
              <li key={s.name}>
                <span className="is-unlinked" aria-label={s.label}>
                  <Icon name={s.name} size={24} />
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className={`v3-reels__stage${playing ? '' : ' is-held'}`}
          ref={stageRef}
          {...swipe}
          onMouseEnter={() => setHeld(true)}
          onMouseLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={() => setHeld(false)}
        >
          <ul className="v3-reels__track">
            {ring.map((r, i) => {
              const isActive = offsets[i] === 0;
              return (
                <li
                  key={i}
                  className={`v3-reels__reel${isActive ? ' is-active' : ''}`}
                  style={styleOf(i)}
                  aria-hidden={!isActive}
                  onClick={() => !isActive && setActive(i)}
                >
                  <img src={r.cover} alt="" loading="lazy" draggable={false} />
                </li>
              );
            })}
          </ul>

          {/* The phone stays put in the middle; the reels slide along behind it */}
          <div className="v3-reels__phone">
            {/* Its screen: the reels sit on the faces of a cube that turns from one to the
                next, as Instagram Stories do */}
            <div className="v3-reels__screen">
              {ring.map((r, i) => {
                const isActive = offsets[i] === 0;
                return (
                  <div key={i} className="v3-reels__face" style={styleOf(i)} aria-hidden={!isActive}>
                    <img src={r.cover} alt="" loading="lazy" draggable={false} />
                    {isActive && watching && (
                      <video
                        ref={videoRef}
                        className="v3-reels__video"
                        src={r.video}
                        poster={r.cover}
                        playsInline
                        preload="auto"
                        aria-label={r.label}
                        onEnded={() => step(1)}
                        onClick={() => setPaused((p) => !p)}
                      />
                    )}
                  </div>
                );
              })}
            </div>
            {/* Instagram story progress: one bar per reel, the current one filling */}
            <div className="v3-reels__progress" aria-hidden>
              {REELS.map((_, k) => (
                <span key={k} className={k < current ? 'is-done' : undefined}>
                  {k === current && (
                    <i
                      key={active}
                      ref={fillRef}
                      className={watching ? 'is-live' : undefined}
                      onAnimationEnd={watching ? undefined : () => step(1)}
                    />
                  )}
                </span>
              ))}
            </div>

            {watching && (
              <div className="v3-reels__tools">
                <a className="v3-reels__tool" href={now.post} target="_blank" rel="noreferrer" aria-label="Open on Instagram">
                  <Icon name="instagram" size={20} />
                </a>
                <button
                  type="button"
                  className="v3-reels__tool"
                  aria-label={muted ? 'Turn sound on' : 'Mute'}
                  onClick={() => setMuted((m) => !m)}
                >
                  <Icon name={muted ? 'speakerSlash' : 'speakerHigh'} size={20} />
                </button>
              </div>
            )}

            {(!watching || paused) && (
              <button
                type="button"
                className="v3-reels__play"
                aria-label={`Play: ${now.label}`}
                onClick={() => {
                  setWatching(true);
                  setPaused(false);
                }}
              >
                <img src={play} alt="" width={32} height={32} />
              </button>
            )}
          </div>

          <button
            type="button"
            className="v3-arrow v3-reels__arrow v3-reels__arrow--prev"
            aria-label="Previous reel"
            onClick={() => step(-1)}
          >
            <Icon name="caretLeft" size={24} />
          </button>
          <button type="button" className="v3-arrow v3-reels__arrow v3-reels__arrow--next" aria-label="Next reel" onClick={() => step(1)}>
            <Icon name="caretRight" size={24} />
          </button>
        </div>
      </div>
    </section>
  );
}
