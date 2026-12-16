import { forwardRef, useEffect, useRef, useState } from 'react';
import { scrollToY } from '../../../lib/smoothScroll';
import Icon from '../Icon';
import type { NavMode } from '../Nav';
import { PROPERTY } from './propertyData';
import './PropertyHero.css';
import GalleryModal from './GalleryModal';
import TourModal from './TourModal';
import VideoModal from './VideoModal';
import { useVersionB } from './variant';

/** The page's sections, in order, for the section navigation */
export const SECTIONS = [
  { id: 'amenities', label: 'Amenities' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'location', label: 'Location' },
  { id: 'promos', label: 'Promos' },
  { id: 'faqs', label: 'FAQs' },
  { id: 'waitlist', label: 'Join the waitlist' },
];

/** Scroll a section to just under the pinned section bar */
export function goToSection(id: string) {
  const el = document.getElementById(id);
  if (el) scrollToY(el.getBoundingClientRect().top + window.scrollY - 72);
}

/**
 * Figma: Hero (70:6735). Full screen: the photo (fixed, so the page scrolls over it like
 * the homepage hero) under two 40% glass-dark overlays, the section
 * navigation (glass) under the main bar, and the property's name, address, CTAs and
 * media links. The section navigation stays put under the main bar as the page scrolls
 * (so the two never overlap): glass over the hero, then a white bar with the current
 * section lit in mahogany (79:9255). It moves up to the top while the main bar is hidden,
 * and back down under it when it returns.
 */
const PropertyHero = forwardRef<HTMLElement, { navMode: NavMode }>(function PropertyHero({ navMode }, ref) {
  const b = useVersionB();
  const slotRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  // The 360 tour, in a pop-up
  const [tour, setTour] = useState(false);
  const [video, setVideo] = useState(false);
  const [photos, setPhotos] = useState(false);

  // Pinned as soon as the page moves (it stays where it starts, under the main bar); track
  // the section in view
  useEffect(() => {
    const onScroll = () => {
      setPinned(window.scrollY > 0);
      // The name, buttons and links fade out as they reach the section bar, instead of
      // sliding under it and the main bar. Each fades over the distance between where it
      // starts (unscrolled, fully shown) and the bar, so nothing is faded at the top
      const line = (listRef.current?.getBoundingClientRect().bottom ?? 138) + 24;
      contentRef.current?.querySelectorAll<HTMLElement>(':scope > *').forEach((el) => {
        const top = el.getBoundingClientRect().top;
        const span = Math.max(1, Math.min(120, top + window.scrollY - line));
        el.style.opacity = String(Math.min(1, Math.max(0, (top - line) / span)));
      });
      let lit: string | null = null;
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) lit = s.id;
      }
      setCurrent(lit);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Keep the lit section in view in the bar (it scrolls sideways on small screens)
  useEffect(() => {
    const list = listRef.current;
    const item = list?.querySelector<HTMLElement>('.is-active');
    if (!list || !item) return;
    const left = item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2;
    list.scrollTo({ left, behavior: 'smooth' });
  }, [current, pinned, navMode]);

  // Over the hero it keeps its glass look; past it (the main bar out of its hero state) it's white
  const light = pinned && navMode !== 'hero';
  // The main bar hidden: move up to the top
  const raised = pinned && navMode === 'hidden';
  // Out of the way over the amenities, so it doesn't cover their media card
  const tucked = light && current === 'amenities';

  return (
    <section ref={ref} className="v3-phero" aria-labelledby="v3-phero-title">
      {/* The photo stays put as the page scrolls; this window shows it only behind the hero */}
      <div className="v3-phero__window" aria-hidden>
        <div className="v3-phero__bg">
          <img src={PROPERTY.hero} alt="" />
        </div>
      </div>

      <div className="v3-phero__slot" ref={slotRef}>
        <nav
          className={`v3-subnav${pinned ? ' is-pinned' : ''}${light ? ' is-light' : ''}${raised ? ' is-raised' : ''}${tucked ? ' is-tucked' : ''}`}
          aria-hidden={tucked || undefined}
          aria-label="On this page"
        >
          <ul className="v3-subnav__list" ref={listRef}>
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className={`v3-subnav__item${light && current === s.id ? ' is-active' : ''}`}
                  aria-current={light && current === s.id ? 'location' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    goToSection(s.id);
                  }}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="v3-phero__content" ref={contentRef}>
        <div className="v3-phero__text">
          {!b && <p className="type-eyebrow">{PROPERTY.country}</p>}
          <h1 id="v3-phero-title" className={`type-h1${b ? ' type-serif' : ''}`}>
            {PROPERTY.brand} <em>{PROPERTY.place}</em>
          </h1>
          <p className="type-body-lg">{b ? `${PROPERTY.street}, ${PROPERTY.city}, ${PROPERTY.country}` : PROPERTY.street}</p>
        </div>
        <div className="v3-phero__ctas">
          <a
            href="#rooms"
            className="btn btn--primary v3-phero__find"
            onClick={(e) => {
              e.preventDefault();
              goToSection('rooms');
            }}
          >
            Find a room
          </a>
          <a href={PROPERTY.experience} className="btn v3-phero__experience" target="_blank" rel="noopener">
            Enter the experience
          </a>
        </div>
        <div className="v3-phero__media">
          <button type="button" className="v3-phero__media-link" onClick={() => setVideo(true)}>
            <Icon name="playCircle" size={20} />
            Property video
          </button>
          <button type="button" className="v3-phero__media-link" onClick={() => setTour(true)}>
            <Icon name="tour360" size={20} />
            360 virtual tour
          </button>
          <button type="button" className="v3-phero__media-link" onClick={() => setPhotos(true)}>
            <Icon name="image" size={20} />
            See all photos
          </button>
        </div>
      </div>
      {tour && <TourModal onClose={() => setTour(false)} />}
      {video && <VideoModal onClose={() => setVideo(false)} />}
      {photos && <GalleryModal onClose={() => setPhotos(false)} />}
    </section>
  );
});

export default PropertyHero;
