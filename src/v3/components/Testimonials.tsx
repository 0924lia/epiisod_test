import rya from '../assets/why/resident-rya.jpg';
import melina from '../assets/why/resident-melina.jpg';
import alexander from '../assets/why/resident-alexander.jpg';
import millicent from '../assets/why/resident-millicent.jpg';
import ranni from '../assets/why/resident-ranni.jpg';
import corhyn from '../assets/why/resident-corhyn.jpg';
import sellen from '../assets/why/resident-sellen.jpg';
import type { CSSProperties } from 'react';
import Icon from './Icon';
import { CarouselControls, useLoop } from './LoopCarousel';
import SectionHeading from './SectionHeading';
import './Testimonials.css';

/**
 * face: where the face is in the photo (0–1 across and down) and how far to zoom in
 * (default 1.25), so the frame can put it in its upper middle. ratio: photo width / height.
 */
type Resident = {
  name: string;
  university: string;
  review: string;
  image: string;
  ratio: number;
  face: { x: number; y: number; zoom?: number };
};

const RESIDENTS: Resident[] = [
  {
    name: 'Rya',
    university: 'Macquarie University',
    review: 'I moved from Jakarta knowing nobody. The welcome week dinners meant I had friends before classes started.',
    image: rya,
    ratio: 0.667,
    face: { x: 0.51, y: 0.37 },
  },
  {
    name: 'Melina',
    university: 'University of Sydney',
    review: 'My studio is small but so well thought out: a proper desk, lots of storage and a bed I sleep well in.',
    image: melina,
    ratio: 0.667,
    face: { x: 0.53, y: 0.24 },
  },
  {
    name: 'Alexander',
    university: 'UNSW Sydney',
    review: 'Bills, Wi-Fi and the gym are all in the rent, so budgeting is easy. The rooftop is my favourite study spot.',
    image: alexander,
    ratio: 0.667,
    face: { x: 0.29, y: 0.45, zoom: 1.4 },
  },
  {
    name: 'Millicent',
    university: 'Macquarie University',
    review: "Five minutes to campus and the metro is right there. It's the first place since home that feels like mine.",
    image: millicent,
    ratio: 0.62,
    face: { x: 0.18, y: 0.32, zoom: 1.5 },
  },
  {
    name: 'Ranni',
    university: 'RMIT University',
    review: 'The community team runs something every week. I joined the run club on a whim and now I lead it.',
    image: ranni,
    ratio: 0.667,
    face: { x: 0.56, y: 0.3 },
  },
  {
    name: 'Corhyn',
    university: 'University of Melbourne',
    review: 'Even nicer in person than in the photos: lots of light, plants everywhere, and it always feels calm.',
    image: corhyn,
    ratio: 0.667,
    face: { x: 0.49, y: 0.39 },
  },
  {
    name: 'Sellen',
    university: 'Monash University',
    review: "The people on my floor cook together most Sundays. I'm staying for my second year without a second thought.",
    image: sellen,
    ratio: 0.666,
    face: { x: 0.66, y: 0.4, zoom: 1.4 },
  },
];

/**
 * Figma: Why EPIISOD, Hear from our residents (63:8738). "Real voices, real stories": a
 * looping row of resident portraits in white frames. The one in the middle opens up with
 * their review, name and university around it; the rest show their name. Each photo is
 * placed so the face sits in the upper middle of its frame, clear of the review.
 */
export default function Testimonials() {
  const { active, step, setActive, offsets, styleOf, swipe } = useLoop(RESIDENTS.length, 3);

  return (
    <section className="v3-voices v3-section" aria-labelledby="v3-voices-title">
      <div className="v3-page v3-voices__page">
        <SectionHeading
          align="center"
          eyebrow="Hear from our residents"
          headline={
            <span id="v3-voices-title">
              Real voices, <em className="v3-accent">real stories</em>
            </span>
          }
          actions={
            <>
              <span className="btn btn--primary is-unlinked">Book a tour</span>
              <span className="btn btn--secondary is-unlinked">Find a room</span>
            </>
          }
        />

        <div className="v3-voices__stage" {...swipe}>
          <ul className="v3-voices__track">
            {RESIDENTS.map((r, i) => {
              const isActive = offsets[i] === 0;
              return (
                <li
                  key={r.name}
                  className={`v3-voices__item${isActive ? ' is-active' : ''}`}
                  style={styleOf(i)}
                  aria-hidden={!isActive}
                  onClick={() => !isActive && setActive(i)}
                >
                  <div className="v3-voices__photo">
                    <img
                      src={r.image}
                      alt=""
                      style={
                        {
                          '--fx': r.face.x,
                          '--fy': r.face.y,
                          '--z': r.face.zoom ?? 1.25,
                          '--a': r.ratio,
                        } as CSSProperties
                      }
                    />
                    <p className="type-h4 v3-voices__name">{r.name}</p>
                  </div>

                  {/* Figma: focused (66:5018). The review around the card in the middle:
                      an opening quote top left, the review bottom right under a closing
                      quote, and the name over the university tag bottom left. */}
                  <span className="v3-voices__quote v3-voices__quote--open" aria-hidden>
                    <Icon name="quotes" size={24} />
                  </span>
                  <blockquote className="v3-voices__review">
                    <span className="v3-voices__quote v3-voices__quote--close" aria-hidden>
                      <Icon name="quotes" size={24} />
                    </span>
                    <p className="v3-voices__bubble type-body">{r.review}</p>
                  </blockquote>
                  <cite className="v3-voices__chip type-h5">{r.name}</cite>
                  <p className="v3-voices__uni type-eyebrow">
                    <Icon name="graduationCap" />
                    {r.university}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>

        <CarouselControls active={active} count={RESIDENTS.length} step={step} label="story" />
      </div>
    </section>
  );
}
