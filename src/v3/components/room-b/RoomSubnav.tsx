import { useEffect, useRef, useState } from 'react';
import { scrollToY } from '../../../lib/smoothScroll';
import '../property/PropertyHero.css';

/** The room page's parts, in order, for the section navigation */
const SECTIONS = [
  { id: 'room-gallery', label: 'Gallery' },
  { id: 'room-overview', label: 'Overview' },
  { id: 'room-included', label: 'What’s included' },
  { id: 'room-floorplan', label: 'Floor plan' },
  { id: 'room-location', label: 'Location' },
  { id: 'faqs', label: 'FAQs' },
];

/** Scroll a part to just under the section bar (buttons, not #links: Lenis would take those
    straight to the top) (16 under the main bar, 42 high, then 24) */
export function goToRoomSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY;
  // Going down hides the main bar; going up shows it
  const header = y > window.scrollY ? 0 : (document.querySelector('.v3-nav')?.getBoundingClientRect().height ?? 72);
  scrollToY(y - header - 16 - 42 - 24);
}

/**
 * Figma: Navigation (235:25463). The section bar from the property page, in its light look
 * (sand glass, the part in view lit in mahogany), across the top of the room column. It
 * stays in view as the page scrolls (sticky, see RoomB.css): 16 under the main bar, or 16
 * from the top while that's hidden, level with the booking panel beside it.
 */
export default function RoomSubnav() {
  const listRef = useRef<HTMLUListElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(SECTIONS[0].id);
  // Stuck at the top as the page scrolls: the bar turns white
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      let lit = SECTIONS[0].id;
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) lit = s.id;
      }
      setCurrent(lit);
      const nav = navRef.current;
      if (nav) setStuck(window.scrollY > 0 && nav.getBoundingClientRect().top <= parseFloat(getComputedStyle(nav).top) + 1);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Keep the lit part in view in the bar (it scrolls sideways on small screens)
  useEffect(() => {
    const list = listRef.current;
    const item = list?.querySelector<HTMLElement>('.is-active');
    if (!list || !item) return;
    list.scrollTo({ left: item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2, behavior: 'smooth' });
  }, [current]);

  return (
    <nav ref={navRef} className={`v3-subnav is-light v3-roomb__subnav${stuck ? ' is-stuck' : ''}`} aria-label="On this page">
      <ul className="v3-subnav__list" ref={listRef}>
        {SECTIONS.map((s) => (
          <li key={s.id}>
            <button
              type="button"
              className={`v3-subnav__item${current === s.id ? ' is-active' : ''}`}
              aria-current={current === s.id ? 'location' : undefined}
              onClick={() => goToRoomSection(s.id)}
            >
              {s.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
