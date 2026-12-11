import Dropdown from './Dropdown';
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
            <Dropdown
              key={field.key}
              className={`v3-select v3-select--solid${TABLET_KEYS.includes(field.key) ? '' : ' v3-booking__desktop-only'}`}
              placement="up"
              label={field.label}
              tabIndex={visible ? 0 : -1}
              value={search[field.key]}
              options={[{ value: '', label: field.all }, ...field.options]}
              onChange={(v) => onSearchChange({ ...search, [field.key]: v })}
            />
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
