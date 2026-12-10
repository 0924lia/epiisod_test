import { useRef } from 'react';
import type { CSSProperties } from 'react';
import { gsap, useGSAP } from '../../../lib/smoothScroll';
import room from '../../assets/why-b/home-room.jpg';
import room2 from '../../assets/why-b/home-room2.jpg';
import study from '../../assets/why-b/home-study.jpg';
import cafe from '../../assets/why-b/home-cafe.jpg';
import lounges from '../../assets/why-b/home-lounges.jpg';
import kitchen from '../../assets/why-b/home-kitchen.jpg';
import gym from '../../assets/why-b/well-gym.jpg';
import FillImg from './FillImg';
import type { Crop } from './FillImg';
import PillarHeading from './PillarHeading';
import './Comfort.css';

type Space = { title: string; image: string; height: number; crop?: Crop };

/**
 * Figma: 199:11199, four columns of photo cards (282 wide, 24 apart). top: where the
 * column starts; drift: how far it slides up while the section crosses the screen, so the
 * columns move at different speeds.
 */
const COLUMNS: { top: number; drift: number; spaces: Space[] }[] = [
  {
    top: 45,
    drift: 60,
    spaces: [
      { title: 'Your room', image: room, height: 330, crop: [246.88, 140.61, -30.37, -24.8] },
      { title: 'Your room', image: room2, height: 330 },
    ],
  },
  { top: 98, drift: 30, spaces: [{ title: 'Study space', image: study, height: 380 }] },
  {
    top: 0,
    drift: 50,
    spaces: [
      { title: 'Cafe', image: cafe, height: 292 },
      { title: 'Lounges', image: lounges, height: 208 },
    ],
  },
  {
    top: 45,
    drift: 90,
    spaces: [
      { title: 'Kitchen', image: kitchen, height: 340 },
      { title: 'Gym', image: gym, height: 380 },
    ],
  },
];

/**
 * Figma: Why EPIISOD (version B), Comfort-led design (188:10739). "Designed to feel like
 * home." over a staggered wall of the spaces, cut off at the bottom where the next section
 * begins. Each column drifts up at its own speed as the page scrolls.
 */
export default function Comfort() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.v3-comfort__col').forEach((col) => {
          gsap.fromTo(
            col,
            { y: Number(col.dataset.drift) / 2 },
            {
              y: -Number(col.dataset.drift) / 2,
              ease: 'none',
              scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          );
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="v3-comfort" aria-labelledby="v3-comfort-title">
      <div className="v3-page v3-comfort__page">
        <PillarHeading
          id="v3-comfort-title"
          eyebrow="Comfort-led design"
          headline={
            <>
              Designed to feel <em>like home.</em>
            </>
          }
          description="Rooms with a proper desk and plenty of light, quiet study spaces, shared kitchens and lounges, and a café downstairs. Every space is made for living, not just staying."
        />
      </div>

      <div className="v3-comfort__wall">
        <div className="v3-comfort__cols">
          {COLUMNS.map((col, c) => (
            <ul key={c} className="v3-comfort__col" data-drift={col.drift} style={{ marginTop: col.top }}>
              {col.spaces.map((s, i) => (
                <li key={i} className="v3-photo-card v3-comfort__card" style={{ '--h': `${s.height}px` } as CSSProperties}>
                  <FillImg src={s.image} crop={s.crop} />
                  <h3 className="v3-photo-card__title type-h4 v3-comfort__title">{s.title}</h3>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
