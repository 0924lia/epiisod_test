import Icon from './Icon';
import { SEARCH_FIELDS } from './searchFields';
import type { SearchValues } from './searchFields';
import './StickyBookingBar.css';

type Props = {
  visible: boolean;
  search: SearchValues;
  onSearchChange: (values: SearchValues) => void;
};

/** Tablet shows City, Room type and Term only (Figma: Sticky booking bar, Tablet). */
const TABLET_KEYS = ['city', 'room', 'term'];

/**
 * Figma: Sticky booking bar, Surface=Light (30:9015). Fixed to the bottom of the screen
 * once the hero has scrolled away, with the same fields as the hero search (their values
 * are shared). Mobile: one FIND YOUR ROOM button that takes you back up to the full search.
 */
export default function StickyBookingBar({ visible, search, onSearchChange }: Props) {
  return (
    <div className={`v3-booking${visible ? ' is-visible' : ''}`} aria-hidden={!visible}>
      <form className="v3-booking__inner" onSubmit={(e) => e.preventDefault()} aria-label="Find your room">
        <p className="v3-booking__message">Find your room</p>
        <div className="v3-booking__fields">
          {SEARCH_FIELDS.map((field) => (
            <label key={field.key} className={`v3-select v3-select--solid${TABLET_KEYS.includes(field.key) ? '' : ' v3-booking__desktop-only'}`}>
              <span className="visually-hidden">{field.label}</span>
              <select
                value={search[field.key]}
                tabIndex={visible ? 0 : -1}
                onChange={(e) => onSearchChange({ ...search, [field.key]: e.target.value })}
              >
                <option value="">{field.all}</option>
                {field.options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
              <Icon name="caretDown" />
            </label>
          ))}
        </div>
        {/* Search results aren't designed yet; does nothing for now */}
        <button type="submit" className="btn btn--sm btn--primary v3-booking__search" tabIndex={visible ? 0 : -1}>
          Search
          <Icon name="search" />
        </button>
        <button
          type="button"
          className="btn btn--sm btn--primary v3-booking__mobile"
          tabIndex={visible ? 0 : -1}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          Find your room
        </button>
      </form>
    </div>
  );
}
