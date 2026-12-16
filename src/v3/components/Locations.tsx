import { useEffect, useRef, useState } from 'react';
import macquariePark from '../assets/home/loc-macquarie-park.jpg';
import bedford from '../assets/home/loc-bedford.jpg';
import mackenzie from '../assets/home/loc-mackenzie.jpg';
import fairway from '../assets/home/loc-fairway.jpg';
// Figma uses the same render for Stirling and Euston until their own photos arrive
import stirlingEuston from '../assets/home/loc-stirling-euston.jpg';
import { gsap } from '../../lib/smoothScroll';
import Icon from './Icon';
import SectionHeading from './SectionHeading';
import './Locations.css';

type Property = {
  name: string;
  /** Its page, where there is one */
  href?: string;
  city: string;
  image: string;
  text: string;
  soon?: boolean;
};

type Country = { name: string; properties: Property[] };

const SOON_TEXT = 'Opening soon next to the university. Register to hear first when rooms are released.';

const COUNTRIES: Country[] = [
  {
    name: 'Australia',
    properties: [
      {
        name: 'Macquarie Park',
        // The version B property page (only the homepage's contained cards link, and that's /v3/home-b)
        href: '/v3/home-b/locations/macquarie-park',
        city: 'Sydney',
        image: macquariePark,
        text: 'Studios and shared apartments, a short walk from Macquarie University and the metro.',
      },
      {
        name: 'Bedford',
        city: 'Melbourne',
        image: bedford,
        text: 'City living with a rooftop pool, study spaces and every bill included.',
      },
      {
        name: 'MacKenzie',
        city: 'Melbourne',
        image: mackenzie,
        text: SOON_TEXT,
        soon: true,
      },
      {
        name: 'Fairway',
        city: 'Perth',
        image: fairway,
        text: SOON_TEXT,
        soon: true,
      },
      {
        name: 'Stirling',
        city: 'Perth',
        image: stirlingEuston,
        text: SOON_TEXT,
        soon: true,
      },
    ],
  },
  {
    name: 'United Kingdom',
    properties: [
      {
        name: 'Euston',
        city: 'London',
        image: stirlingEuston,
        text: SOON_TEXT,
        soon: true,
      },
    ],
  },
];

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const citiesOf = (c: Country) => [...new Set(c.properties.map((p) => p.city))];

/**
 * Figma: locations (21:5894), with its end-of-scroll (34:11731) and one-property
 * (34:11503) states. Left: the section heading, the country list and the carousel arrows.
 * Right: the country's properties in a row of cards that runs to the edge of the screen and
 * scrolls sideways (arrows, swipe or trackpad), passing under the left column. City tags
 * filter the row. Arrows are disabled at either end, so both are when everything fits.
 */
/**
 * contained (EPIISOD 2.0 global-homepage, 148:9765): the serif heading, then the country as
 * a plain label over the city tags (ALL in
 * mahogany); white cards (Card, Style=Contained, Image=Square) with the city, the name in
 * serif italic and VIEW PROPERTY →, or, for those not open yet, a dimmed photo with a
 * COMING SOON tag and MORE DETAILS COMING SOON in grey.
 */
export default function Locations({ variant = 'plain' }: { variant?: 'plain' | 'contained' }) {
  const contained = variant === 'contained';
  const [countryIndex, setCountryIndex] = useState(0);
  const [city, setCity] = useState<string | null>(null);
  // Mobile: the country list is a dropdown (only the current country shows until opened)
  const [listOpen, setListOpen] = useState(false);
  const [edges, setEdges] = useState({ start: true, end: true });
  const trackRef = useRef<HTMLUListElement>(null);

  const country = COUNTRIES[countryIndex];
  const cities = citiesOf(country);
  const properties = country.properties.filter((p) => !city || p.city === city);

  // Which ends of the row are reached; re-checked on scroll, resize and filter changes
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      setEdges({
        start: track.scrollLeft <= 2,
        end: track.scrollLeft >= max - 2,
      });
    };
    track.scrollTo({ left: 0 });
    update();
    track.addEventListener('scroll', update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(track);
    return () => {
      track.removeEventListener('scroll', update);
      ro.disconnect();
    };
  }, [countryIndex, city]);

  // Arrows glide to the next (or previous) card with an eased tween, rather than the
  // browser's quick built-in smooth scroll; each press goes on from where the last one aims
  const target = useRef<number | null>(null);
  const step = (direction: 1 | -1) => {
    const track = trackRef.current;
    const cards = track ? Array.from(track.querySelectorAll<HTMLElement>('.v3-loc__card')) : [];
    if (!track || !cards.length) return;
    const max = track.scrollWidth - track.clientWidth;
    const stops = cards.map((c) => Math.min(max, c.offsetLeft - cards[0].offsetLeft));
    const from = target.current ?? track.scrollLeft;
    const next = direction > 0 ? (stops.find((x) => x > from + 2) ?? max) : ([...stops].reverse().find((x) => x < from - 2) ?? 0);
    target.current = next;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Snapping (phones) would fight the tween: off while it runs
    track.style.scrollSnapType = 'none';
    gsap.to(track, {
      scrollLeft: next,
      duration: reduced ? 0 : 0.9,
      ease: 'power3.inOut',
      overwrite: true,
      onComplete: () => {
        target.current = null;
        track.style.scrollSnapType = '';
      },
    });
  };

  const cityFilters = (
    <div className="v3-loc__filters" role="group" aria-label="Filter by city">
      {[null, ...cities].map((c) => (
        <button
          key={c ?? 'all'}
          type="button"
          className={`pill v3-loc__filter${city === c ? ' is-active' : ''}`}
          aria-pressed={city === c}
          onClick={() => setCity(c)}
        >
          {(c ?? 'All').toUpperCase()}
        </button>
      ))}
    </div>
  );

  return (
    <section className={`v3-loc v3-section v3-paper${contained ? ' v3-loc--contained' : ''}`} aria-labelledby="v3-loc-title">
      <div className="v3-page v3-loc__page">
        <div className="v3-loc__side">
          <div className="v3-loc__intro">
            <SectionHeading
              eyebrow="Locations"
              serif={contained}
              headline={
                <span id="v3-loc-title">
                  Write your <em className="v3-loc__accent">story</em>
                </span>
              }
              description={
                contained
                  ? 'Modern spaces, all-inclusive amenities, and a vibrant student community are all in the cities where you study.'
                  : 'Modern spaces, all-inclusive amenities, and a vibrant student community—all in the cities where you study.'
              }
            />

            {!contained && (
              <ul className={`v3-loc__countries${listOpen ? ' is-open' : ''}`}>
                {COUNTRIES.map((c, i) => {
                  const n = citiesOf(c).length;
                  return (
                    <li key={c.name}>
                      <button
                        type="button"
                        className={`v3-loc__country${i === countryIndex ? ' is-active' : ''}`}
                        aria-pressed={i === countryIndex}
                        aria-expanded={i === countryIndex ? listOpen : undefined}
                        onClick={() => {
                          const dropdown = window.matchMedia('(max-width: 767px)').matches;
                          if (dropdown && i === countryIndex) {
                            setListOpen(!listOpen);
                            return;
                          }
                          setCountryIndex(i);
                          setCity(null);
                          setListOpen(false);
                        }}
                      >
                        <span className="v3-loc__country-name">
                          <Icon name="mapPin" size={20} />
                          {c.name}
                        </span>
                        <span className="type-body-sm v3-loc__country-count">
                          {plural(n, 'city', 'cities')} • {plural(c.properties.length, 'Property', 'Properties')}
                        </span>
                        {/* Mobile dropdown caret, flips up while the list is open */}
                        <Icon name="caretDown" size={24} className="v3-loc__country-caret" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}

            {/* Contained version (156:12833): the country as a plain label, the city tags under it */}
            {contained && (
              <div className="v3-loc__where">
                <p className="v3-loc__country-label">
                  <span className="v3-loc__country-name">
                    <Icon name="mapPin" size={20} />
                    {country.name}
                  </span>
                </p>
                {cityFilters}
              </div>
            )}
          </div>

          {/* Figma: Carousel controls (arrows only) */}
          <div className="v3-loc__arrows">
            <button type="button" className="v3-arrow" aria-label="Previous property" disabled={edges.start} onClick={() => step(-1)}>
              <Icon name="caretLeft" size={24} />
            </button>
            <button type="button" className="v3-arrow" aria-label="Next property" disabled={edges.end} onClick={() => step(1)}>
              <Icon name="caretRight" size={24} />
            </button>
          </div>
        </div>

        <div className="v3-loc__content">
          {!contained && (
            <div className="v3-loc__header">
              <h3 className="type-h5 v3-loc__country-title">{country.name}</h3>
              {cityFilters}
            </div>
          )}

          <ul ref={trackRef} className="v3-loc__track">
            {properties.map((p) =>
              contained ? (
                <li key={p.name} className={`v3-loc__card v3-loc__card--contained${p.soon ? ' is-soon' : ''}`}>
                  <div className="v3-loc__card-image">
                    <img src={p.image} alt="" loading="lazy" />
                    {p.soon && <span className="v3-loc__card-tag">COMING SOON</span>}
                  </div>
                  <div className="v3-loc__card-body">
                    <div className="v3-loc__card-text">
                      <p className="type-eyebrow v3-loc__city">{p.city}</p>
                      <h4 className="type-h4 type-serif v3-loc__card-name">{p.name}</h4>
                    </div>
                    {p.soon ? (
                      <span className="v3-loc__card-soon">More details coming soon</span>
                    ) : p.href ? (
                      <a className="v3-loc__card-link" href={p.href}>
                        View property
                        <Icon name="arrowRight" size={20} />
                      </a>
                    ) : (
                      <span className="v3-loc__card-link is-unlinked">
                        View property
                        <Icon name="arrowRight" size={20} />
                      </span>
                    )}
                  </div>
                </li>
              ) : (
                <li key={p.name} className="v3-loc__card">
                  {/* TODO: once the property pages exist, make the image a link to the same page
                    as the CTA below (an <a> wrapping the image, tabIndex={-1} so keyboard users
                    get one stop per card) */}
                  <div className="v3-loc__image">
                    <img src={p.image} alt="" loading="lazy" />
                    {p.soon && <span className="pill v3-loc__soon">COMING SOON!</span>}
                  </div>
                  <div className="v3-loc__body">
                    <p className="type-eyebrow v3-loc__city">{p.city}</p>
                    <h4 className="type-h4 v3-loc__name">{p.name}</h4>
                    <p className="type-body">{p.text}</p>
                  </div>
                  {/* Property pages aren't designed yet: no link for now */}
                  <span className="btn btn--sm btn--secondary is-unlinked">{p.soon ? 'Register interest' : 'View rooms'}</span>
                </li>
              ),
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
