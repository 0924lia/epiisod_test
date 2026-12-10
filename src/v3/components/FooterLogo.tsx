import { useRef } from 'react';
import { gsap, useGSAP } from '../../lib/smoothScroll';
import mark from '../assets/icons/logo-mark-footer.svg';
import wm01 from '../assets/footer/wordmark-01.svg';
import wm02 from '../assets/footer/wordmark-02.svg';
import wm03 from '../assets/footer/wordmark-03.svg';
import wm04 from '../assets/footer/wordmark-04.svg';
import wm05 from '../assets/footer/wordmark-05.svg';
import wm06 from '../assets/footer/wordmark-06.svg';
import wm07 from '../assets/footer/wordmark-07.svg';
import wm08 from '../assets/footer/wordmark-08.svg';
import wm09 from '../assets/footer/wordmark-09.svg';
import wm10 from '../assets/footer/wordmark-10.svg';
import wm11 from '../assets/footer/wordmark-11.svg';
import wm12 from '../assets/footer/wordmark-12.svg';
import { MORPHS, WM_W, WM_H, crescentAt, fitMorphs } from './footerMorph';

/** The EPIISOD wordmark's parts (top right bottom left, % of the wordmark), as in v2 */
const WORDMARK: { src: string; inset: string; kind: 'arc' | 'letter' }[] = [
  { src: wm01, inset: '0.92% 12.3% 64.45% 72.86%', kind: 'arc' },
  { src: wm02, inset: '0% 43.42% 64.45% 41.46%', kind: 'arc' },
  { src: wm03, inset: '0.94% 74.84% 64.45% 10.33%', kind: 'arc' },
  { src: wm04, inset: '64.67% 27.8% -0.07% 57.1%', kind: 'arc' },
  { src: wm05, inset: '64.67% 59.11% 0.14% 25.88%', kind: 'arc' },
  // letters E P I I S O D
  { src: wm06, inset: '21.84% 95.11% 21.62% 0%', kind: 'letter' },
  { src: wm07, inset: '22.08% 79.08% 21.86% 15.4%', kind: 'letter' },
  { src: wm08, inset: '22.31% 65.95% 22.09% 32.51%', kind: 'letter' },
  { src: wm09, inset: '22.31% 50.26% 22.09% 48.2%', kind: 'letter' },
  { src: wm10, inset: '21.22% 33% 20.98% 62.31%', kind: 'letter' },
  { src: wm11, inset: '21.24% 14.85% 21.02% 75.55%', kind: 'letter' },
  { src: wm12, inset: '21.77% 0% 21.56% 92.08%', kind: 'letter' },
];

/** The emblem centred on the wordmark (Figma units, as in v2) and its E inside it */
const EMBLEM = 263;
const EMBLEM_X = (WM_W - EMBLEM) / 2;
const EMBLEM_Y = (WM_H - EMBLEM) / 2;
const EMBLEM_E = [98.64, 68.27, 65.76, 126.5];

/**
 * The footer's logo, with v2's emblem → wordmark animation at v3's size: the emblem is the
 * 156px mark (Figma 156:11912), so the wordmark it opens into is about 811px wide (v2: 263
 * → 1368). The footer itself stays as it is; once it's reached, the emblem opens out:
 * each lobe reshapes into the arc it becomes (footerMorph.ts), the E slides left and the
 * other letters rise in behind it, right → left. With reduced motion it's the still mark.
 */
export default function FooterLogo() {
  const bandRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const band = bandRef.current;
      const box = band?.querySelector<HTMLElement>('.v3-flogo__wordmark');
      if (!band || !box) return;

      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const parts = gsap.utils.toArray<HTMLElement>('.v3-flogo__part--letter');
        const morphs = gsap.utils.toArray<SVGPathElement>('.v3-flogo__morph path');
        const [e, ...others] = parts;
        const at = (el: HTMLElement) => ({ x: el.offsetLeft + el.offsetWidth / 2, y: el.offsetTop + el.offsetHeight / 2 });
        const unit = () => box.offsetWidth / WM_W;
        // The footer is in place as it is; once it's reached (its foot at the bottom of the
        // screen, i.e. the end of the page), the logo opens out on its own, and closes back
        // into the emblem when the page scrolls back up
        const footer = band.closest('footer') ?? band;
        const tl = gsap.timeline({
          paused: true,
          defaults: { ease: 'sine.inOut' },
          scrollTrigger: {
            trigger: footer,
            start: 'bottom bottom+=60',
            toggleActions: 'play none none reverse',
            invalidateOnRefresh: true,
          },
        });
        // About 2s in all
        tl.timeScale(0.75);

        // Each lobe is redrawn every frame as a true crescent part-way to its arc, so it never
        // warps; the first and last frames are the exact drawings
        const shapes = fitMorphs();
        const morph = { t: 0 };
        const draw = () => {
          const t = morph.t;
          morphs.forEach((path, i) => {
            path.setAttribute(
              'd',
              t <= 0.001 ? MORPHS[i].from.d : t >= 0.999 ? MORPHS[i].to.d : crescentAt(shapes[i].from, shapes[i].to, t),
            );
          });
        };
        tl.fromTo(morph, { t: 0 }, { t: 1, duration: 1, onUpdate: draw, onStart: draw }, 0);
        MORPHS.forEach((m, i) => tl.fromTo(morphs[i], { fill: m.from.fill }, { fill: m.to.fill, duration: 1 }, 0));

        // The E is the same size in both: it only travels
        tl.fromTo(
          e,
          {
            x: () => (EMBLEM_X + EMBLEM_E[0] + EMBLEM_E[2] / 2) * unit() - at(e).x,
            y: () => (EMBLEM_Y + EMBLEM_E[1] + EMBLEM_E[3] / 2) * unit() - at(e).y,
          },
          { x: 0, y: 0, duration: 1 },
          0,
        );
        // Set up front: a staggered fromTo only pre-renders its first letter
        gsap.set(others, { yPercent: 40, opacity: 0 });
        tl.to(others, { yPercent: 0, opacity: 1, duration: 0.6, stagger: { each: 0.08, from: 'end' } }, 0.35);
      });
    },
    { scope: bandRef },
  );

  return (
    <div ref={bandRef} className="v3-flogo">
      <a href="/v3/home-b" className="v3-flogo__link" aria-label="EPIISOD home">
        {/* Animated: the emblem's lobes (live paths) and the wordmark's letters */}
        <span className="v3-flogo__wordmark" aria-hidden>
          {WORDMARK.map((part, i) => (
            <span key={i} className={`v3-flogo__part v3-flogo__part--${part.kind}`} style={{ inset: part.inset }}>
              <img src={part.src} alt="" />
            </span>
          ))}
          <svg className="v3-flogo__morph" viewBox={`0 0 ${WM_W} ${WM_H}`} preserveAspectRatio="none">
            {MORPHS.map((m, i) => (
              <path key={i} d={m.from.d} fill={m.from.fill} />
            ))}
          </svg>
        </span>
        {/* Reduced motion: the still mark (Figma 156:11912) */}
        <img className="v3-flogo__mark" src={mark} alt="" width={156} height={156} />
      </a>
    </div>
  );
}
