import { forwardRef } from 'react';
// Figma: the hero photo is the same image as the Life @ EPIISOD reading tile
import hero from '../assets/home/life-reading.jpg';
import Icon from './Icon';
import { SEARCH_FIELDS } from './searchFields';
import type { SearchValues } from './searchFields';
import './Hero.css';

type Props = {
  search: SearchValues;
  onSearchChange: (values: SearchValues) => void;
};

/**
 * Figma: Hero, Type=Homepage (Desktop 1440). The photo under a 40% glass-dark
 * overlay, the centred h1 and line, and the Glass dark search bar. The navigation sits
 * over it (fixed, see Nav).
 */
const Hero = forwardRef<HTMLElement, Props>(function Hero({ search, onSearchChange }, ref) {
  return (
    <section ref={ref} className="v3-hero" id="v3-hero">
      {/* Fixed behind the page: the hero scrolls away over a still photo */}
      <div className="v3-hero__bg" aria-hidden>
        <img className="v3-hero__image" src={hero} alt="" />
        <div className="v3-hero__overlay" />
      </div>

      <div className="v3-hero__content">
        <div className="v3-hero__text">
          <h1 className="type-h1">
            Thoughtfully designed
            <br />
            <em>student living</em>
          </h1>
          <p className="type-body-lg">
            Modern spaces, all-inclusive amenities, and a vibrant student community—all in the cities where you study.
          </p>
        </div>

        {/* Figma: Search bar, Surface=Glass dark; FIND A ROOM is Primary with a glass edge */}
        <form className="v3-search" id="v3-search" onSubmit={(e) => e.preventDefault()} aria-label="Find a room">
          {SEARCH_FIELDS.map((field) => (
            <label key={field.key} className="v3-search__field">
              <span className="type-eyebrow">{field.label}</span>
              <span className="v3-select">
                <select value={search[field.key]} onChange={(e) => onSearchChange({ ...search, [field.key]: e.target.value })}>
                  <option value="">{field.all}</option>
                  {field.options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
                <Icon name="caretDown" />
              </span>
            </label>
          ))}
          {/* Leads to the search results page once it's designed; does nothing yet */}
          <button type="submit" className="btn btn--sm btn--primary v3-search__submit">
            Find a room
          </button>
        </form>
      </div>
    </section>
  );
});

export default Hero;
