import app from '../assets/why/exp-app.jpg';
import smart from '../assets/why/exp-smart.jpg';
import convenience from '../assets/why/exp-convenience.jpg';
import wellness from '../assets/why/exp-wellness.jpg';
import community from '../assets/why/exp-community.jpg';
import cafe from '../assets/why/exp-cafe.jpg';
import { CarouselControls, useLoop } from './LoopCarousel';
import SectionHeading from './SectionHeading';
import './Experience.css';

/** position: the photo's crop (object-position) when the centre isn't the right part */
type Feature = { title: string; text: string; image: string; position?: string };

const FEATURES: Feature[] = [
  {
    title: 'EPIISOD Living app',
    text: 'Book a study room, report a repair or pay your rent, all from your phone.',
    image: app,
  },
  {
    title: 'Smart living',
    text: 'Keyless entry, fast Wi-Fi in every room and parcel lockers in the lobby.',
    image: smart,
  },
  {
    title: 'Unmatched convenience',
    text: 'Minutes from campus and transport, with every bill bundled into one weekly rent.',
    image: convenience,
  },
  {
    title: 'Wellness built-in',
    text: 'A gym, yoga studio and pool downstairs, so a workout fits between lectures.',
    image: wellness,
  },
  {
    title: 'Community and support',
    text: 'A friendly on-site team and resident events every week, from trivia to day trips.',
    image: community,
  },
  {
    title: 'Resident-only café',
    text: 'Coffee, a quick breakfast or a quiet corner to read, steps from your door.',
    image: cafe,
  },
];

/**
 * Figma: Why EPIISOD, Experience (63:6998). "Built around your story": a looping row of
 * overlay cards; the one in the middle is taller (384 → 480). Arrows, swipe or a click on
 * a side card bring a card to the middle.
 */
export default function Experience() {
  const { active, step, setActive, offsets, styleOf, swipe } = useLoop(FEATURES.length, 2);

  return (
    <section className="v3-exp v3-section" aria-labelledby="v3-exp-title">
      <div className="v3-page v3-exp__page">
        <SectionHeading
          align="center"
          eyebrow="Experience"
          headline={
            <span id="v3-exp-title">
              Built around <em className="v3-accent">your story</em>
            </span>
          }
          actions={
            <>
              <span className="btn btn--primary is-unlinked">Book a tour</span>
              <span className="btn btn--secondary is-unlinked">Find a room</span>
            </>
          }
        />

        <div className="v3-exp__stage" {...swipe}>
          <ul className="v3-exp__track" aria-live="polite">
            {FEATURES.map((f, i) => {
              const isActive = offsets[i] === 0;
              return (
                <li
                  key={f.title}
                  className={`v3-exp__card${isActive ? ' is-active' : ''}`}
                  style={styleOf(i)}
                  aria-hidden={Math.abs(offsets[i]) > 1}
                  onClick={() => !isActive && setActive(i)}
                >
                  <img src={f.image} alt="" style={{ objectPosition: f.position }} />
                  <div className="v3-exp__body">
                    <h3 className="type-h4">{f.title}</h3>
                    <p className="type-body">{f.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <CarouselControls active={active} count={FEATURES.length} step={step} label="feature" />
      </div>
    </section>
  );
}
