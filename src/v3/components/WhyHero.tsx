import { useRef } from 'react';
import type { CSSProperties } from 'react';
import { gsap, useGSAP } from '../../lib/smoothScroll';
import wellness from '../assets/why/pillar-wellness.jpg';
import comfort from '../assets/why/pillar-comfort.jpg';
import effortless from '../assets/why/pillar-effortless.jpg';
import logoMark from '../assets/icons/logo-mark.svg';
import './WhyHero.css';

/** How far each column of cards travels up while the hero scrolls away (px) */
const DRIFT = [60, 160];

function Pillar({ image, title }: { image: string; title: string }) {
  return (
    <figure className="v3-why-hero__card">
      <img src={image} alt="" />
      <figcaption className="type-h4">{title}</figcaption>
    </figure>
  );
}

/**
 * Figma: Why EPIISOD hero (63:7984). The headline on paper, beside two staggered columns
 * of the brand pillars (overlay cards) that run past the hero top and bottom. The columns
 * drift up at different speeds as the page scrolls.
 */
export default function WhyHero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.v3-why-hero__col').forEach((col, i) => {
          gsap.to(col, {
            y: -DRIFT[i],
            ease: 'none',
            scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: 0.6 },
          });
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="v3-why-hero v3-paper" aria-labelledby="v3-why-title">
      <div className="v3-why-hero__inner">
        <div className="v3-why-hero__text">
          <p className="type-eyebrow">Why EPIISOD</p>
          <h1 id="v3-why-title" className="type-h1">
            Thoughtfully designed <em>student living</em>
          </h1>
        </div>

        <div className="v3-why-hero__cards">
          <div className="v3-why-hero__col">
            <Pillar image={wellness} title="Wellness" />
            <Pillar image={comfort} title="Comfort-led design" />
          </div>
          <div className="v3-why-hero__col v3-why-hero__col--offset">
            <Pillar image={effortless} title="Effortless living" />
            <div className="v3-why-hero__note">
              <span
                className="v3-why-hero__mark"
                aria-hidden
                style={{ '--logo': `url("${logoMark}")` } as CSSProperties}
              />
              <p className="type-statement">Where it all comes together</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
