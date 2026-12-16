import { forwardRef, useRef } from 'react';
import { gsap, useGSAP } from '../../lib/smoothScroll';
// Figma: the hero photo is the same image as the Life @ EPIISOD reading tile
import hero from '../assets/home/life-reading.jpg';
import heroJump from '../assets/home-b/hero-jump.jpg';
import Dropdown from './Dropdown';
import { SEARCH_FIELDS } from './searchFields';
import type { SearchValues } from './searchFields';
import './Hero.css';

type Props = {
  /** serif (Figma 148:9415): the jumping-students photo, a serif h1 with "student living" in italic, no line under it */
  variant?: 'classic' | 'serif';
  search: SearchValues;
  onSearchChange: (values: SearchValues) => void;
  /** Where FIND A ROOM goes, with the choices in the address (version B: the Find a room page) */
  action?: string;
};

/**
 * Figma: Hero, Type=Homepage (Desktop 1440). The photo under a 40% glass-dark
 * overlay, the centred h1 and line, and the Glass dark search bar. The navigation sits
 * over it (fixed, see Nav).
 */
const Hero = forwardRef<HTMLElement, Props>(function Hero({ search, onSearchChange, variant = 'classic', action }, ref) {
  const serif = variant === 'serif';
  const contentRef = useRef<HTMLDivElement>(null);

  // The bar over the hero is see-through: the heading and the search bar fade out as they
  // scroll up to it, so they never run through the navigation
  useGSAP(
    () => {
      const header = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 72;
      // Where an element sits on the page, without the parallax transform on the content
      const docTop = (el: HTMLElement) => {
        let top = 0;
        for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null) top += n.offsetTop;
        return top;
      };
      gsap.utils.toArray<HTMLElement>('.v3-hero__text, .v3-search').forEach((el) => {
        gsap.fromTo(
          el,
          { autoAlpha: 1 },
          {
            autoAlpha: 0,
            ease: 'none',
            // From when it's 160px below the bar to when it reaches it; never before the page
            // has scrolled (on phones the heading starts close to the bar), and over at least
            // 120px of scroll
            scrollTrigger: {
              start: () => Math.max(0, docTop(el) - header() - 160),
              end: () => Math.max(120, docTop(el) - header() - 8),
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      // Serif version: parallax into the next section. The heading and search scroll at about
      // half the page's speed (the photo behind is already still), so the locations section
      // slides up over them
      const content = contentRef.current;
      const hero = content?.parentElement;
      if (serif && content && hero)
        gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
          gsap.fromTo(
            content,
            { y: 0 },
            {
              y: () => hero.offsetHeight * 0.45,
              ease: 'none',
              scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
            },
          );
        });
    },
    { scope: contentRef, dependencies: [serif] },
  );
  return (
    <section ref={ref} className={`v3-hero${serif ? ' v3-hero--serif' : ''}`} id="v3-hero">
      {/* Fixed behind the page: the hero scrolls away over a still photo */}
      <div className="v3-hero__bg" aria-hidden>
        <img className="v3-hero__image" src={serif ? heroJump : hero} alt="" />
        <div className="v3-hero__overlay" />
      </div>

      <div ref={contentRef} className="v3-hero__content">
        <div className="v3-hero__text">
          {serif ? (
            <h1 className="type-h1 type-serif">
              Thoughtfully designed
              <br />
              <em>student living</em>
            </h1>
          ) : (
            <>
              <h1 className="type-h1">
                Thoughtfully designed
                <br />
                <em>student living</em>
              </h1>
              <p className="type-body-lg">
                Modern spaces, all-inclusive amenities, and a vibrant student community—all in the cities where you study.
              </p>
            </>
          )}
        </div>

        {/* Figma: Search bar, Surface=Glass dark; FIND A ROOM is Primary with a glass edge */}
        <form
          className="v3-search"
          id="v3-search"
          onSubmit={(e) => {
            e.preventDefault();
            if (!action) return;
            const query = new URLSearchParams(Object.entries(search).filter(([, v]) => v)).toString();
            window.location.href = query ? `${action}?${query}` : action;
          }}
          aria-label="Find a room"
        >
          {SEARCH_FIELDS.map((field) => (
            <div key={field.key} className="v3-search__field">
              <span className="type-eyebrow" id={`v3-search-${field.key}`}>
                {field.label}
              </span>
              <Dropdown
                className="v3-select"
                labelledBy={`v3-search-${field.key}`}
                value={search[field.key]}
                options={[{ value: '', label: field.all }, ...field.options]}
                onChange={(v) => onSearchChange({ ...search, [field.key]: v })}
              />
            </div>
          ))}
          {/* Version B: opens the Find a room page; elsewhere it does nothing yet */}
          <button type="submit" className="btn btn--sm btn--primary v3-search__submit">
            Find a room
          </button>
        </form>
      </div>
    </section>
  );
});

export default Hero;
