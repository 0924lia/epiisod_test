import { useRef } from 'react';
import type { CSSProperties } from 'react';
import { gsap, useGSAP } from '../../../lib/smoothScroll';
import friends from '../../assets/about-b/hero-1.jpg';
import shadows from '../../assets/about-b/hero-2.jpg';
import campus from '../../assets/about-b/hero-3.jpg';
import FillImg from '../why-b/FillImg';
import type { Crop } from '../why-b/FillImg';
import '../why-b/WhyHeroB.css';
import './AboutHero.css';

/** The collage is 588 × 604 in Figma (the photos' extent) */
const W = 588;
const H = 604;

/** box: left, top, width, height on the collage; rate: how far it drifts up as the hero scrolls away */
const PHOTOS: { src: string; box: [number, number, number, number]; crop?: Crop; rate: number }[] = [
  { src: friends, box: [0, 0, 302, 410], crop: [108.61, 100, -0.04, 0], rate: 16 },
  { src: shadows, box: [342, 123, 246, 358], crop: [123.9, 106.42, -11.79, -6.42], rate: 32 },
  { src: campus, box: [56, 444, 190, 160], rate: 8 },
];

const place = ([l, t, w, h]: [number, number, number, number]) =>
  ({ left: `${(l / W) * 100}%`, top: `${(t / H) * 100}%`, width: `${(w / W) * 100}%`, height: `${(h / H) * 100}%` }) as CSSProperties;

/**
 * Figma: About (version B), Hero (220:11837). "Where your story finds its place" beside
 * three photos. Built on the Why EPIISOD hero: the text and photos rise in on load, and
 * each photo drifts up at its own speed as the page scrolls.
 */
export default function AboutHero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({ defaults: { ease: 'power3.out' } })
          .from('.v3-whyb-hero__text > *', { y: 24, opacity: 0, duration: 0.9, stagger: 0.12 })
          .from('.v3-whyb-hero__photo', { y: 48, opacity: 0, duration: 1.1, stagger: 0.12 }, 0.1);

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
    <section ref={ref} className="v3-whyb-hero v3-about-hero" aria-labelledby="v3-about-title">
      <div className="v3-whyb-hero__inner">
        <div className="v3-whyb-hero__text">
          <p className="type-eyebrow">This is EPIISOD</p>
          <h1 id="v3-about-title" className="type-h1 type-serif">
            Where your story <em className="v3-accent">finds its place</em>
          </h1>
        </div>

        <div className="v3-whyb-hero__collage v3-about-hero__collage" aria-hidden>
          {PHOTOS.map((p) => (
            <div key={p.src} className="v3-whyb-hero__photo" style={place(p.box)} data-rate={p.rate}>
              <FillImg src={p.src} crop={p.crop} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
