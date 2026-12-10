import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/smoothScroll';
import photo from '../../assets/why-b/banner.jpg';
import SectionHeading from '../SectionHeading';
import './StoryCard.css';

/**
 * Figma: Why EPIISOD (version B), subscribe (188:10512). "Write your story with EPIISOD"
 * and BOOK A TOUR on a rounded photo card under a dark tint, on white. The card holds
 * still while the photo slides slowly inside it as the page scrolls.
 */
export default function StoryCard() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.v3-story-card__photo',
          { yPercent: -4 },
          { yPercent: 4, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } },
        );
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="v3-story-card v3-section" aria-labelledby="v3-story-card-title">
      <div className="v3-page v3-story-card__card">
        <img className="v3-story-card__photo" src={photo} alt="" loading="lazy" />
        <SectionHeading
          serif
          align="center"
          surface="dark"
          eyebrow="EPIISOD living"
          headline={
            <span id="v3-story-card-title">
              Write <em className="v3-accent--highlight">your story</em> with EPIISOD
            </span>
          }
          actions={<span className="btn btn--primary-on-dark is-unlinked">Book a tour</span>}
        />
      </div>
    </section>
  );
}
