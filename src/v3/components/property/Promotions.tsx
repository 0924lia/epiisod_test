import { useRef } from 'react';
import { CarouselControls, useCarouselGestures, useLoop } from '../LoopCarousel';
import { goToSection } from './PropertyHero';
import { PROMOS } from './propertyData';
import './Promotions.css';
import { useVersionB } from './variant';

/**
 * The promotions twice over: with five, the cards two from the middle show at the screen's
 * edges, so the one that loops round would jump across in view. Doubled, the card that
 * loops round is always well off screen.
 */
const SLIDES = [...PROMOS, ...PROMOS];

/**
 * Figma: Latest promotions (76:10433). The heading with BOOK A TOUR and FIND A ROOM, then
 * a looping row of promotion cards (photo, title, text, LEARN MORE), the middle one
 * centred with the others either side, and the carousel controls under it. Besides the
 * arrows, a sideways trackpad swipe, a mouse drag or a touch swipe moves it. Hovering a
 * card zooms its photo in slightly.
 */
export default function Promotions() {
  const b = useVersionB();
  const { active, step, offsets, styleOf, swipe } = useLoop(SLIDES.length, 2);
  const stageRef = useRef<HTMLDivElement>(null);
  useCarouselGestures(stageRef, step);

  return (
    <section id="promos" className="v3-promos v3-section v3-paper" aria-labelledby="v3-promos-title">
      <div className="v3-page">
        <div className="v3-promos__head">
          <h2 id="v3-promos-title" className={`type-h2${b ? ' type-serif' : ''}`}>
            Latest <em>promotions</em>
          </h2>
          <div className="v3-promos__ctas">
            <span className="btn btn--primary is-unlinked">Book a tour</span>
            {!b && (
              <a
                href="#rooms"
                className="btn btn--secondary"
                onClick={(e) => {
                  e.preventDefault();
                  goToSection('rooms');
                }}
              >
                Find a room
              </a>
            )}
          </div>
        </div>

        <div className="v3-promos__stage" ref={stageRef} data-lenis-prevent-horizontal {...swipe}>
          <ul className="v3-promos__track" aria-live="polite">
            {SLIDES.map((p, i) => (
              <li key={i} className="v3-promo" style={styleOf(i)} aria-hidden={Math.abs(offsets[i]) > 1}>
                <div className="v3-promo__image">
                  <img src={p.image} alt="" loading="lazy" />
                </div>
                <div className="v3-promo__body">
                  <div className="v3-promo__text">
                    <h3 className={b ? 'type-serif v3-promo__title' : 'type-h4'}>{p.title}</h3>
                    <p className="type-body">{p.text}</p>
                  </div>
                  <span className={b ? 'v3-promo__more is-unlinked' : 'btn btn--secondary btn--sm is-unlinked'}>Learn more</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <CarouselControls active={active % PROMOS.length} count={PROMOS.length} step={step} label="promotion" />
      </div>
    </section>
  );
}
