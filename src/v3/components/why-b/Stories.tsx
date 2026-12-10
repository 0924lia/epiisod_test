import { useRef } from 'react';
import s1 from '../../assets/why-b/story-1.jpg';
import s2 from '../../assets/why-b/story-2.jpg';
import s3 from '../../assets/why-b/story-3.jpg';
import featured from '../../assets/why-b/story-featured.jpg';
import s5 from '../../assets/why-b/story-5.jpg';
import s6 from '../../assets/why-b/story-6.jpg';
import s7 from '../../assets/why-b/story-7.jpg';
import tail from '../../assets/why-b/quote-tail.svg';
import { CarouselControls, useCarouselGestures, useLoop } from '../LoopCarousel';
import SectionHeading from '../SectionHeading';
import './Stories.css';

type Story = { name: string; university: string; review: string; image: string };

const STORIES: Story[] = [
  {
    name: 'Jerren',
    university: 'Macquarie University',
    review: 'I moved from Jakarta knowing nobody. The welcome week dinners meant I had friends before classes started.',
    image: s5,
  },
  {
    name: 'Millicent',
    university: 'University of Sydney',
    review: 'My studio is small but so well thought out: a proper desk, lots of storage and a bed I sleep well in.',
    image: s2,
  },
  {
    name: 'Alexander',
    university: 'UNSW Sydney',
    review: 'Bills, Wi-Fi and the gym are all in the rent, so budgeting is easy. The rooftop is my favourite study spot.',
    image: s3,
  },
  {
    name: 'Melina',
    university: 'Macquarie University',
    review: "Five minutes to campus and the metro is right there. It's the first place since home that feels like mine.",
    image: featured,
  },
  {
    name: 'Sellen',
    university: 'RMIT University',
    review: 'The community team runs something every week. I joined the run club on a whim and now I lead it.',
    image: s1,
  },
  {
    name: 'Corhyn',
    university: 'University of Melbourne',
    review: 'Even nicer in person than in the photos: lots of light, plants everywhere, and it always feels calm.',
    image: s7,
  },
  {
    name: 'Ranni',
    university: 'Monash University',
    review: "The people on my floor cook together most Sundays. I'm staying for my second year without a second thought.",
    image: s6,
  },
];

/**
 * Figma: Why EPIISOD (version B), Real voices (188:9891). A row of resident photos with
 * the one in the middle opened out into a card: the photo, their review and who they
 * are. Moving on (arrows, swipe, drag, or a click on a photo) closes it back to a photo
 * as the next one opens.
 */
export default function Stories() {
  // Two rounds of the stories, so the one wrapping from one end to the other always jumps
  // well off screen
  const ring = [...STORIES, ...STORIES];
  const { active, setActive, step, offsets, styleOf, swipe } = useLoop(ring.length, 3);
  const stageRef = useRef<HTMLDivElement>(null);
  useCarouselGestures(stageRef, step);

  return (
    <section className="v3-stories v3-section" aria-labelledby="v3-stories-title">
      <div className="v3-page v3-stories__page">
        <SectionHeading
          serif
          align="center"
          eyebrow="Hear from our residents"
          headline={
            <span id="v3-stories-title">
              Real voices, <span className="v3-accent">real stories</span>
            </span>
          }
        />

        <div className="v3-stories__stage" ref={stageRef} {...swipe}>
          <ul className="v3-stories__track" aria-live="polite">
            {ring.map((s, i) => {
              const isActive = offsets[i] === 0;
              return (
                <li
                  key={i}
                  className={`v3-stories__item${isActive ? ' is-active' : ''}`}
                  style={styleOf(i)}
                  aria-hidden={!isActive}
                  onClick={() => !isActive && setActive(i)}
                >
                  <div className="v3-stories__photo">
                    <img src={s.image} alt="" loading="lazy" draggable={false} />
                  </div>
                  <img className="v3-stories__tail" src={tail} alt="" />
                  <blockquote className="v3-stories__body">
                    <p className="v3-stories__review">“{s.review}”</p>
                    <footer>
                      <p className="v3-stories__name">{s.name}</p>
                      <p className="type-eyebrow v3-stories__uni">{s.university}</p>
                    </footer>
                  </blockquote>
                </li>
              );
            })}
          </ul>
        </div>

        <CarouselControls active={active % STORIES.length} count={STORIES.length} step={step} label="story" />
      </div>
    </section>
  );
}
