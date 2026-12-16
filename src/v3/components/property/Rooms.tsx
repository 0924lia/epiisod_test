import { useId, useMemo, useState } from 'react';
import Dropdown from '../Dropdown';
import Icon from '../Icon';
import SectionHeading from '../SectionHeading';
import RoomCard from './RoomCard';
import RoomControls, { type SortId } from './RoomControls';
import { roomHref } from '../room-b/roomDetails';
import { ROOMS, type RoomType } from './propertyData';
import './Rooms.css';
import { useVersionB } from './variant';

type Filters = { type: RoomType | 'all'; price: string; term: string };

const TYPE_OPTIONS = [
  { value: 'all', label: 'All room types' },
  { value: 'Studio', label: 'Studio' },
  { value: 'Shared', label: 'Shared apartment' },
];

/** Price bands: [label, lowest, highest] */
const PRICE_OPTIONS: [string, number, number][] = [
  ['All prices', 0, Infinity],
  ['Under AU$ 750', 0, 749.99],
  ['AU$ 750 – 850', 750, 850],
  ['Over AU$ 850', 850.01, Infinity],
];

// The lease lengths the offers are written for, and the short stay (Signature and Aspect
// Studios only). Lease terms don't change the rooms on offer yet
const TERM_OPTIONS = ['All terms', '52 weeks', '48 weeks', '44 weeks', '24 weeks', 'Short stay (12+ weeks)'];

const ALL: Filters = { type: 'all', price: PRICE_OPTIONS[0][0], term: TERM_OPTIONS[0] };

/** Figma: Search field (Solid): an UPPERCASE label over a sand pill with a chevron */
function Field({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (v: string) => void;
}) {
  const id = useId();
  return (
    <div className="v3-field">
      <span className="type-eyebrow v3-field__label" id={id}>
        {label}
      </span>
      <Dropdown className="v3-field__control" labelledBy={id} value={value} options={options} onChange={onChange} />
    </div>
  );
}

/**
 * Figma: Rooms (70:7722; list view 75:6081). "Find your space" with the room search
 * (room type, price range and term; FIND A ROOM applies them, Reset clears them and shows
 * every room again), then the view controls:
 * grid or list, sort by price, only available rooms, and the All / Studio / Shared
 * quick filter. Rooms show as a 4-up grid of cards or as list rows.
 */
export default function Rooms() {
  const b = useVersionB();
  const [draft, setDraft] = useState<Filters>(ALL);
  const [filters, setFilters] = useState<Filters>(ALL);
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [sort, setSort] = useState<SortId>('none');
  const [availableOnly, setAvailableOnly] = useState(false);

  const rooms = useMemo(() => {
    const [, lo, hi] = PRICE_OPTIONS.find(([l]) => l === filters.price) ?? PRICE_OPTIONS[0];
    const list = ROOMS.filter(
      (r) => (filters.type === 'all' || r.type === filters.type) && r.price >= lo && r.price <= hi && (!availableOnly || r.available),
    );
    if (sort === 'asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'desc') list.sort((a, b) => b.price - a.price);
    return list;
  }, [filters, sort, availableOnly]);

  // The quick filter sets the room type straight away (and in the search form)
  const quick = (type: Filters['type']) => {
    setDraft((d) => ({ ...d, type }));
    setFilters((f) => ({ ...f, type }));
  };

  return (
    <section id="rooms" className="v3-rooms v3-section" aria-labelledby="v3-rooms-title">
      <div className="v3-page">
        <div className="v3-rooms__head">
          <SectionHeading
            serif={b}
            eyebrow="Rooms"
            headline={
              <span id="v3-rooms-title">
                Find your <em>space</em>
              </span>
            }
          />
          <form
            className="v3-rooms__form"
            onSubmit={(e) => {
              e.preventDefault();
              setFilters(draft);
            }}
          >
            {/* Version B: room type is chosen with the chips below instead */}
            {!b && (
              <Field
                label="Room types"
                value={draft.type}
                options={TYPE_OPTIONS}
                onChange={(v) => setDraft({ ...draft, type: v as Filters['type'] })}
              />
            )}
            <Field
              label="Price range"
              value={draft.price}
              options={PRICE_OPTIONS.map(([l]) => ({ value: l, label: l === 'All prices' ? l : l }))}
              onChange={(v) => setDraft({ ...draft, price: v })}
            />
            <Field
              label="Term"
              value={draft.term}
              options={TERM_OPTIONS.map((t) => ({ value: t, label: t }))}
              onChange={(v) => setDraft({ ...draft, term: v })}
            />
            {/* Figma: Search (84:11202): Reset over FIND A ROOM */}
            <div className="v3-rooms__submit">
              <button
                type="button"
                className="v3-rooms__reset"
                onClick={() => {
                  setDraft(ALL);
                  setFilters(ALL);
                }}
              >
                <Icon name="arrowClockwise" />
                Reset
              </button>
              <button type="submit" className="btn btn--primary btn--sm v3-rooms__find">
                Find a room
              </button>
            </div>
          </form>
        </div>

        <RoomControls
          view={view}
          onView={setView}
          sort={sort}
          onSort={setSort}
          availableOnly={availableOnly}
          onAvailableOnly={setAvailableOnly}
          type={filters.type}
          onType={quick}
          labels={b}
        />

        {rooms.length ? (
          <ul className={`v3-rooms__list is-${view}`}>
            {rooms.map((r) => (
              <li key={r.id}>
                <RoomCard room={r} layout={view} href={b ? roomHref(r) : undefined} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="v3-rooms__empty">
            No rooms match these filters.{' '}
            <button
              type="button"
              onClick={() => {
                setDraft(ALL);
                setFilters(ALL);
                setAvailableOnly(false);
              }}
            >
              Show all rooms
            </button>
          </p>
        )}
      </div>
    </section>
  );
}
