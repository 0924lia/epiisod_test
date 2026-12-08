import jump from '../assets/home-b/life-jump.jpg';
import jumpCutout from '../assets/home-b/life-jump-cutout.png';
import skate from '../assets/home-b/life-skate.jpg';
import skateCutout from '../assets/home-b/life-skate-cutout.png';
import cafe from '../assets/home-b/life-cafe.jpg';
import matcha from '../assets/home-b/life-matcha.jpg';
import sunglasses from '../assets/home-b/life-sunglasses.jpg';
import group from '../assets/home-b/life-group.jpg';
import legs from '../assets/home-b/life-legs.jpg';
import shoes from '../assets/home-b/life-shoes.jpg';
import ringGreen from '../assets/home-b/ring-green.svg';
import ringYellow from '../assets/home-b/ring-yellow.svg';
import { useRef } from 'react';
import { gsap, useGSAP } from '../../lib/smoothScroll';
import cardWellness from '../assets/home-b/life-card-wellness.jpg';
import cardEffortless from '../assets/home-b/life-card-effortless.jpg';
import cardComfort from '../assets/home-b/life-card-comfort.jpg';
import Partners from './Partners';
import SectionHeading from './SectionHeading';
import './LifeShowcase.css';

/**
 * A photo tile. With a ring and a cut-out, the ring passes behind the person: photo, then
 * the ring, then the same photo cut out on top (Figma: "R8 04 – 0.5x jump on campus lawn").
 */
function Tile({ className, src, ring, cutout }: { className: string; src: string; ring?: string; cutout?: string }) {
  return (
    <div className={`v3-show__tile ${className}`} aria-hidden>
      {/* Taller than the frame, so it can slide inside it (parallax); the ring and the
          cut-out move with the photo, keeping the person in front of the ring */}
      <div className="v3-show__scene">
        <img src={src} alt="" loading="lazy" />
        {ring && <img className="v3-show__ring" src={ring} alt="" loading="lazy" />}
        {cutout && <img src={cutout} alt="" loading="lazy" />}
      </div>
    </div>
  );
}

/** Figma 180:948: three photo cards, each titled in serif italic over a 30% tint */
const CARDS = [
  { title: 'Wellness', photo: cardWellness },
  { title: 'Effort-less living', photo: cardEffortless },
  { title: 'Comfort-led design', photo: cardComfort },
];
/** How far below the line each card waits before it's revealed (px): the middle one 64 lower,
 *  as in Figma (180:948), rising to line up with the other two */
const SETTLE = [0, 64, 0];

/**
 * EPIISOD 2.0 global-homepage: Life at EPIISOD (156:10165, the heading among eight floating
 * photos), the Wellness / Effort-less living / Comfort-led design cards (180:944) and the
 * partners (156:10694), on one white section.
 *
 * The intro is a zoom-through (fly-through): held once it's on screen, the photos fly out
 * past the edges at their own speeds as if a camera were moving forward through them (each
 * photo also slides subtly inside its frame), the heading grows and fades, and the cards fade
 * in where they sit, in the same held view; then the page scrolls on to the partners, which
 * rise softly into view. With reduced motion it's a plain page: the intro, the cards, the
 * partners.
 */
/** How fast each photo grows (scale + 1 at the end), in DOM order a, b, e, f, g, h, c, d: the
 *  bigger, nearer ones fastest, so they fly past first; the two smallest, by the heading, slowest. */
const ZOOM_RATE = [3.2, 2.2, 1.6, 1.4, 1.0, 1.2, 2.0, 3.4];
/** The zoom-through runs only with motion allowed */
const ZOOM = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function LifeShowcase() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const intro = section?.querySelector<HTMLElement>('.v3-show__intro');
      const spacer = section?.querySelector<HTMLElement>('.v3-show__zoom');
      if (!section || !intro || !spacer) return;

      gsap.matchMedia().add({ motion: '(prefers-reduced-motion: no-preference)', phone: '(max-width: 767px)' }, (ctx) => {
        const { motion, phone } = ctx.conditions as { motion: boolean; phone: boolean };
        if (!motion) return;
        const scrub = phone ? 0.6 : true;

        // Held for the spacer's scroll, each photo grows and moves out from the centre in
        // proportion (a camera moving forward), nearer ones faster; the heading grows slowly and
        // fades; then the cards fade in where they sit and stay a moment before the page moves on
        const tiles = gsap.utils.toArray<HTMLElement>('.v3-show__tile', intro);
        const heading = intro.querySelector<HTMLElement>('.v3-show__heading');
        const arrive = intro.querySelector<HTMLElement>('.v3-show__arrive');
        const k = phone ? 0.6 : 1;
        const fly = gsap.timeline({
          defaults: { duration: 1 },
          scrollTrigger: { trigger: spacer, start: 'top bottom', end: 'bottom bottom', scrub, invalidateOnRefresh: true },
        });
        tiles.forEach((tile, i) => {
          const a = (ZOOM_RATE[i] ?? 2) * k;
          // The photo's centre from the intro's (layout, unaffected by the transform)
          const dx = () => tile.offsetLeft + tile.offsetWidth / 2 - intro.clientWidth / 2;
          const dy = () => tile.offsetTop + tile.offsetHeight / 2 - intro.clientHeight / 2;
          fly
            .fromTo(tile, { x: 0, y: 0, scale: 1 }, { x: () => dx() * a, y: () => dy() * a, scale: 1 + a, ease: 'power2.in' }, 0)
            .fromTo(tile, { opacity: 1 }, { opacity: 0, duration: 0.3, ease: 'power1.in' }, 0.5);
        });
        if (heading)
          fly
            .fromTo(heading, { scale: 1 }, { scale: 1 + 0.6 * k, ease: 'power1.in' }, 0)
            .fromTo(heading, { opacity: 1 }, { opacity: 0, duration: 0.3, ease: 'power1.in' }, 0.35);
        // As the cards arrive, the grain gives way to plain white (for the rest of the section)
        const white = section.querySelector<HTMLElement>('.v3-show__white');
        if (white) fly.fromTo(white, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power1.out' }, 0.75);
        if (arrive)
          fly
            .fromTo(arrive, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, ease: 'power1.out' }, 0.8)
            // Held, fully in, before the page scrolls on
            .to({}, { duration: 0.35 }, 1.15);

        // The cards align smoothly as they're revealed: they show as in Figma, the middle one
        // 64 lower, and once they're in view it glides up into line with the other two on its
        // own (timed, not tied to the scroll); scrolling back before they show resets it
        if (arrive) {
          const cards = gsap.utils.toArray<HTMLElement>('.v3-show__card', arrive);
          const REVEAL = 0.8; // where on the fly-through timeline the cards start to show
          let aligned = false;
          gsap.set(cards, { y: (i: number) => SETTLE[i] ?? 32 });
          const check = () => {
            const t = fly.time();
            if (!aligned && t >= REVEAL) {
              aligned = true;
              gsap.to(cards, { y: 0, duration: 1.1, ease: 'power3.out', delay: 0.15, overwrite: true });
            } else if (aligned && t < REVEAL - 0.05) {
              aligned = false;
              gsap.to(cards, { y: (i: number) => SETTLE[i] ?? 32, duration: 0.3, ease: 'power1.in', overwrite: true });
            }
          };
          fly.eventCallback('onUpdate', check);
        }

        // From the section coming in to the end of the fly-through, each photo slides slowly
        // inside its frame (the ring and cut-out with it)
        gsap.utils.toArray<HTMLElement>('.v3-show__scene', intro).forEach((scene) => {
          gsap.fromTo(
            scene,
            { yPercent: -7 },
            {
              yPercent: 7,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                endTrigger: spacer,
                end: 'bottom bottom',
                scrub,
                invalidateOnRefresh: true,
              },
            },
          );
        });

        // The partners rise softly into view, the heading then each logo in turn
        gsap.fromTo(
          gsap.utils.toArray<HTMLElement>('.v3-show__partners .v3-life__partners-heading, .v3-show__partners .v3-life__logos li'),
          { y: 32, opacity: 0, filter: 'blur(6px)' },
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 1,
            ease: 'power3.out',
            stagger: 0.08,
            scrollTrigger: { trigger: '.v3-show__partners', start: 'top 85%', toggleActions: 'play none none reverse' },
          },
        );
      });
    },
    { scope: sectionRef },
  );

  // The cards' heading and the cards (Figma 180:944)
  const cardsBlock = (
    <>
      <SectionHeading
        align="center"
        serif
        className="v3-show__mini"
        eyebrow="Life at EPIISOD"
        headline={
          <>
            An <em className="v3-accent">elevated</em> student life
          </>
        }
      />
      <ul className="v3-page v3-show__cards">
        {CARDS.map((c) => (
          <li key={c.title} className="v3-show__card">
            <img src={c.photo} alt="" loading="lazy" />
            <h3 className="type-serif v3-show__card-title">{c.title}</h3>
          </li>
        ))}
      </ul>
    </>
  );

  const intro = (
    <div className="v3-show__intro">
      <Tile className="v3-show__tile--a" src={jump} ring={ringGreen} cutout={jumpCutout} />
      <Tile className="v3-show__tile--b" src={cafe} />
      <Tile className="v3-show__tile--e" src={sunglasses} />
      <Tile className="v3-show__tile--f" src={group} />
      <Tile className="v3-show__tile--g" src={legs} />
      <Tile className="v3-show__tile--h" src={shoes} />
      <Tile className="v3-show__tile--c" src={matcha} />
      <Tile className="v3-show__tile--d" src={skate} ring={ringYellow} cutout={skateCutout} />

      <SectionHeading
        align="center"
        serif
        className="v3-show__heading"
        headline={
          <span id="v3-show-title">
            <em className="v3-accent">Life</em> at EPIISOD
          </span>
        }
      />

      {/* Zoom-through: the cards fade in here, in the held view, as the photos fly out */}
      {ZOOM && <div className="v3-show__arrive">{cardsBlock}</div>}
    </div>
  );

  const partners = (
    <div className="v3-page v3-show__partners">
      <Partners />
    </div>
  );

  return (
    <section ref={sectionRef} className={`v3-show${ZOOM ? ' v3-show--zoom' : ''}`} aria-labelledby="v3-show-title">
      {ZOOM ? (
        <>
          {/* Plain white over the grain, faded in as the cards arrive */}
          <div className="v3-show__white" aria-hidden />
          {/* Held (sticky) only for the spacer: the scroll the camera flies through it */}
          <div className="v3-show__stage">
            {intro}
            <div className="v3-show__zoom" aria-hidden />
          </div>
          <div className="v3-show__cover">{partners}</div>
        </>
      ) : (
        <>
          {/* Reduced motion: a plain page, the intro then the cards */}
          {intro}
          <div className="v3-show__cover">
            {cardsBlock}
            {partners}
          </div>
        </>
      )}
    </section>
  );
}
