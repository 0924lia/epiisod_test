import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/smoothScroll';
import location from '../../assets/about-b/life-location.jpg';
import wellness from '../../assets/about-b/life-wellness.jpg';
import people from '../../assets/about-b/life-people.jpg';
import design from '../../assets/about-b/life-design.jpg';
import FillImg from '../why-b/FillImg';
import PillarHeading from '../why-b/PillarHeading';
import './StudentLife.css';

const CARDS = [
  { title: 'Location', image: location },
  { title: 'Wellness', image: wellness },
  { title: 'People', image: people },
  { title: 'Design', image: design },
];

/**
 * Figma: About (version B), Our story (222:12400). "Built around student life." and its
 * description, over four photo cards (Location, Wellness, People, Design) with every
 * second card set 64 lower. The cards rise in one after another as they scroll into view.
 */
export default function StudentLife() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.v3-student-life__card', {
          y: 64,
          opacity: 0,
          duration: 1,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.v3-student-life__grid', start: 'top 85%' },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="v3-student-life v3-section" aria-labelledby="v3-student-life-title">
      <div className="v3-page v3-student-life__page">
        <PillarHeading
          id="v3-student-life-title"
          eyebrow="Our story"
          headline={
            <>
              Built around <em>student life.</em>
            </>
          }
          description="EPIISOD began with one question: what does a student actually need from a home? Where we build, how we design and who we bring together all come back to the answer."
        />

        <ul className="v3-student-life__grid">
          {CARDS.map((c) => (
            <li key={c.title} className="v3-photo-card v3-student-life__card">
              <FillImg src={c.image} />
              <h3 className="v3-photo-card__title v3-student-life__title">{c.title}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
