import { useRef } from 'react';
import { gsap, useGSAP } from '../../lib/smoothScroll';
import workout from '../assets/home/life-workout.jpg';
import reading from '../assets/home/life-reading.jpg';
import breakfast from '../assets/home/life-breakfast.jpg';
import partner1 from '../assets/icons/partner-1.svg';
import partner2 from '../assets/icons/partner-2.svg';
import partner3 from '../assets/icons/partner-3.svg';
import SectionHeading from './SectionHeading';
import './Lifestyle.css';


/** Placeholder partner logos from the design (loremlogo) until the real ones arrive. */
const PARTNERS = [
  { src: partner1, w: 143, h: 22 },
  { src: partner2, w: 140, h: 27 },
  { src: partner3, w: 152, h: 32 },
  { src: partner1, w: 143, h: 22 },
  { src: partner2, w: 140, h: 27 },
  { src: partner3, w: 152, h: 32 },
];

/**
 * How far below its place each column starts (px). The columns rise together over the
 * same stretch of scroll, so each moves at its own speed: out of line on the way up,
 * meeting in the level row as they arrive (the v2 Experience page's Exclusives cards).
 */
const DEPTH = [340, 460, 260];

/**
 * Figma: lifestyle-v1 (56:4446). "An elevated student life": three columns of a white
 * feature card and a photo (Wellness over the workout, breakfast over Comfort-led design,
 * Effortless living over the reading photo), then the partners row.
 */
/** A white feature card: h4 title in green, then body-sm paragraphs. */
function Feature({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  return (
    <div className="v3-life__feature">
      <h3 className="type-h4">{title}</h3>
      {paragraphs.map((p, i) => (
        <p key={i} className="type-body-sm">
          {p}
        </p>
      ))}
    </div>
  );
}

export default function Lifestyle() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const tiles = gsap.utils.toArray<HTMLElement>('.v3-life__col');
        gsap
          .timeline({
            scrollTrigger: {
              trigger: '.v3-life__tiles',
              start: 'top bottom',
              end: 'center 55%',
              scrub: 0.8,
            },
          })
          .fromTo(tiles, { y: (i: number) => DEPTH[i] }, { y: 0, ease: 'power2.out', duration: 1 }, 0)
          .fromTo(tiles, { autoAlpha: 0 }, { autoAlpha: 1, ease: 'none', duration: 0.35 }, 0);
      });
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="v3-life v3-section" aria-labelledby="v3-life-title">
      <div className="v3-page v3-life__page">
        <SectionHeading
          align="center"
          eyebrow="Life @ epiisod"
          headline={
            <span id="v3-life-title">
              An <em className="v3-life__accent">elevated</em> student life
            </span>
          }
          description="Life here goes beyond a room: spaces, services and a community that help you settle in, stay well and make the most of every semester."
        />

        <div className="v3-life__tiles">
          <div className="v3-life__col">
            <Feature
              title="Wellness"
              paragraphs={[
                'A fully equipped gym, yoga and pilates classes, and quiet corners to recharge between lectures. Look after your mind and body without leaving home.',
              ]}
            />
            <div className="v3-life__photo">
              <img src={workout} alt="" loading="lazy" />
            </div>
          </div>
          <div className="v3-life__col">
            <div className="v3-life__photo">
              <img src={breakfast} alt="" loading="lazy" />
            </div>
            <Feature
              title="Comfort-led design"
              paragraphs={[
                'Every studio is furnished for real student life: a queen-size bed, a proper study desk, generous storage and your own kitchenette.',
                'Soft materials, warm light and smart layouts make even the smallest room feel like home.',
              ]}
            />
          </div>
          <div className="v3-life__col">
            <Feature
              title="Effortless living"
              paragraphs={[
                'Bills, high-speed Wi-Fi and contents insurance are all included in one weekly price.',
                'Our on-site team, 24/7 security and the resident app take care of the rest, from parcel collection to maintenance requests.',
              ]}
            />
            <div className="v3-life__photo">
              <img src={reading} alt="" loading="lazy" />
            </div>
          </div>
        </div>

        <div className="v3-life__partners">
          <div className="v3-life__partners-heading">
            <p className="type-eyebrow">Partners</p>
            <h3 className="type-h5">Student experience brought to life</h3>
          </div>
          <ul className="v3-life__logos">
            {PARTNERS.map((p, i) => (
              <li key={i}>
                <img src={p.src} alt="Partner logo" width={p.w} height={p.h} loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
