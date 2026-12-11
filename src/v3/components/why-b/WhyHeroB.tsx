import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/smoothScroll';
import wellness from '../../assets/why-b/hero-wellness.jpg';
import effortless from '../../assets/why-b/hero-effortless.jpg';
import comfort from '../../assets/why-b/hero-comfort.jpg';
import './WhyHeroB.css';

/** The collage's photos and labels; rate: how far each drifts up as the hero scrolls away */
const PHOTOS = [
  { key: 'wellness', src: wellness, rate: 16 },
  { key: 'effortless', src: effortless, rate: 32 },
  { key: 'comfort', src: comfort, rate: 8 },
];

const TAGS = [
  { key: 'wellness', label: 'Wellness', rate: 22 },
  { key: 'effortless', label: 'Effortless living', rate: 38 },
  { key: 'comfort', label: 'Comfort-led design', rate: 12 },
];

/**
 * Figma: Why EPIISOD (version B), Hero (188:9862). "Thoughtfully designed student living"
 * beside a collage of three photos, each labelled with one of the three pillars. The
 * photos rise in on load, the labels follow, and as the page scrolls each piece drifts up
 * at its own speed.
 */
export default function WhyHeroB() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
        intro
          .from('.v3-whyb-hero__text > *', { y: 24, opacity: 0, duration: 0.9, stagger: 0.12 })
          .from('.v3-whyb-hero__photo', { y: 48, opacity: 0, duration: 1.1, stagger: 0.12 }, 0.1)
          .from('.v3-whyb-hero__tag', { scale: 0.8, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'back.out(1.6)' }, 0.7);

        // Each piece drifts up at its own rate while the hero scrolls out (depth)
        gsap.utils.toArray<HTMLElement>('[data-rate]').forEach((el) => {
          // yPercent, not y: the rise-in on load animates y, and sharing it would leave this
          // tween starting (and returning to) wherever the rise-in was when it was made
          gsap.to(el, {
            yPercent: () => (-Number(el.dataset.rate) / el.offsetHeight) * 100,
            ease: 'none',
            invalidateOnRefresh: true,
            scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
          });
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="v3-whyb-hero" aria-labelledby="v3-whyb-title">
      <div className="v3-whyb-hero__inner">
        <div className="v3-whyb-hero__text">
          <p className="type-eyebrow">Why EPIISOD</p>
          <h1 id="v3-whyb-title" className="type-h1 type-serif">
            Thoughtfully designed <em className="v3-accent">student living</em>
          </h1>
        </div>

        <div className="v3-whyb-hero__collage" aria-hidden>
          {PHOTOS.map((p) => (
            <div key={p.key} className={`v3-whyb-hero__photo v3-whyb-hero__photo--${p.key}`} data-rate={p.rate}>
              <img src={p.src} alt="" />
            </div>
          ))}
          {TAGS.map((t) => (
            <span key={t.key} className={`v3-whyb-hero__tag v3-whyb-hero__tag--${t.key}`} data-rate={t.rate}>
              {t.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
