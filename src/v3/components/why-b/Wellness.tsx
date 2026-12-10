import { useRef } from 'react';
import gym from '../../assets/why-b/well-gym.jpg';
import yoga from '../../assets/why-b/well-yoga.jpg';
import pool from '../../assets/why-b/well-pool.jpg';
import plunge from '../../assets/why-b/well-plunge.jpg';
import sauna from '../../assets/why-b/well-sauna.jpg';
import fitness from '../../assets/why-b/well-fitness.jpg';
import health from '../../assets/why-b/well-health.jpg';
import { CarouselControls, useCarouselGestures, useLoop } from '../LoopCarousel';
import FillImg from './FillImg';
import type { Crop } from './FillImg';
import PillarHeading from './PillarHeading';
import './Wellness.css';

const ITEMS: { title: string; image: string; crop?: Crop; position?: string }[] = [
  { title: 'Gym', image: gym },
  { title: 'Yoga Studio', image: yoga },
  { title: 'Rooftop Pool', image: pool },
  { title: 'Ice Plunge', image: plunge, position: '50% 100%' },
  { title: 'Sauna', image: sauna, crop: [137.54, 171.92, -12.95, -0.05] },
  { title: 'Fitness Sessions', image: fitness, crop: [125.62, 157.03, -12.81, -57.1] },
  { title: 'Health & Safety Support', image: health, crop: [245.43, 108.33, -81.15, -3.91] },
];

/**
 * Figma: Why EPIISOD (version B), Wellness (188:9879). "Room to move, rest and reset."
 * and a looping row of square photo cards: the current one sits at the page's left edge,
 * with the rest running off both sides of the screen. Arrows, swipe, a sideways trackpad
 * swipe or a drag move it one card.
 */
export default function Wellness() {
  // Two rounds of the cards, so the one wrapping from one end to the other always jumps
  // well off screen, even on wide screens
  const ring = [...ITEMS, ...ITEMS];
  const { active, step, offsets, styleOf, swipe } = useLoop(ring.length, 2);
  const stageRef = useRef<HTMLDivElement>(null);
  useCarouselGestures(stageRef, step);

  return (
    <section className="v3-wellness v3-section" aria-labelledby="v3-wellness-title">
      <div className="v3-page v3-wellness__page">
        <PillarHeading
          id="v3-wellness-title"
          eyebrow="Wellness"
          headline={
            <>
              Room to{' '}
              <em>
                move, rest <br />
                and reset.
              </em>
            </>
          }
          description="A gym, yoga studio, rooftop pool, sauna and ice plunge, all a lift ride away. Classes and recovery fit between lectures, with support on hand whenever you need it."
        />

        <div className="v3-wellness__stage" ref={stageRef} {...swipe}>
          <ul className="v3-wellness__track">
            {ring.map((item, i) => (
              <li key={i} className="v3-photo-card v3-wellness__card" style={styleOf(i)} aria-hidden={offsets[i] < 0 || offsets[i] > 2}>
                <FillImg src={item.image} crop={item.crop} position={item.position} />
                <h3 className="v3-photo-card__title v3-wellness__title">{item.title}</h3>
              </li>
            ))}
          </ul>
        </div>

        <CarouselControls active={active % ITEMS.length} count={ITEMS.length} step={step} label="space" />
      </div>
    </section>
  );
}
