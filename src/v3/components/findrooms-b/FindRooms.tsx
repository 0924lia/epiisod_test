import { forwardRef, useMemo, useRef, useState } from 'react';
import { scrollToY } from '../../../lib/smoothScroll';
import Dropdown from '../Dropdown';
import Pagination from '../Pagination';
import RoomCard from '../property/RoomCard';
import RoomControls, { type SortId } from '../property/RoomControls';
import { PROPERTY, ROOMS, type Room, type RoomType } from '../property/propertyData';
import { roomHref, SHORT_STAY_ROOMS } from '../room-b/roomDetails';
import { EMPTY_SEARCH, SEARCH_FIELDS, type SearchValues } from '../searchFields';
import hero from '../../assets/find-rooms/hero.jpg';
import '../property/Rooms.css';
import './FindRooms.css';

const PER_PAGE = 12;

/** Every property's rooms, with where they are. Only Macquarie Park has rooms listed so far */
const LISTINGS: { room: Room; property: string; city: string }[] = ROOMS.map((room) => ({
  room,
  property: PROPERTY.place,
  city: PROPERTY.city,
}));

/** Price range choices (the hero search's), as weekly bounds */
const PRICE_BANDS: Record<string, [number, number]> = {
  'Under $400 / week': [0, 399.99],
  '$400–$600 / week': [400, 600],
  'Over $600 / week': [600.01, Infinity],
};

/** Room type, between the search's wording and the chips' */
const toType = (room: string): RoomType | 'all' => (room === 'Studio' ? 'Studio' : room === 'Shared apartment' ? 'Shared' : 'all');
const toRoom = (type: RoomType | 'all') => (type === 'Studio' ? 'Studio' : type === 'Shared' ? 'Shared apartment' : '');

/** A search from the address (the homepage's FIND A ROOM), keeping only choices the fields offer */
function fromAddress(): SearchValues {
  const params = new URLSearchParams(window.location.search);
  const values = { ...EMPTY_SEARCH };
  for (const field of SEARCH_FIELDS) {
    const v = params.get(field.key) ?? '';
    if (field.options.some((o) => (typeof o === 'string' ? o : o.value) === v)) values[field.key] = v;
  }
  return values;
}

/**
 * Figma: Find a Room (252:22419). The hero, "Every room, across every EPIISOD" over the
 * rooftop photo with the room search (Solid) half over its foot; then how many rooms match
 * and from what price, sort, the available toggle and room type chips, the rooms as cards (each with its property) and
 * pagination, twelve to a page. FIND A ROOM applies the search; the chips, sort and toggle
 * apply at once. The homepage's search lands here with its choices in the address.
 */
const FindRooms = forwardRef<HTMLDivElement>(function FindRooms(_, heroRef) {
  const [draft, setDraft] = useState<SearchValues>(fromAddress);
  const [search, setSearch] = useState<SearchValues>(draft);
  const [sort, setSort] = useState<SortId>('none');
  const [availableOnly, setAvailableOnly] = useState(false);
  const [page, setPage] = useState(1);
  const resultsRef = useRef<HTMLParagraphElement>(null);

  const results = useMemo(() => {
    const [lo, hi] = PRICE_BANDS[search.price] ?? [0, Infinity];
    const type = toType(search.room);
    const shortStay = search.term.startsWith('Short Stay');
    const list = LISTINGS.filter(
      ({ room, city }) =>
        (!search.city || search.city === city) &&
        (type === 'all' || room.type === type) &&
        room.price >= lo &&
        room.price <= hi &&
        (!shortStay || SHORT_STAY_ROOMS.includes(room.id)) &&
        (!availableOnly || room.available),
    );
    if (sort === 'asc') list.sort((a, b) => a.room.price - b.room.price);
    if (sort === 'desc') list.sort((a, b) => b.room.price - a.room.price);
    return list;
  }, [search, sort, availableOnly]);

  const pages = Math.max(1, Math.ceil(results.length / PER_PAGE));
  const current = Math.min(page, pages);
  const shown = results.slice((current - 1) * PER_PAGE, current * PER_PAGE);
  const from = results.length ? Math.min(...results.map((r) => r.room.price)) : 0;

  const apply = (next: SearchValues) => {
    setSearch(next);
    setPage(1);
    // Keep the search in the address, so it can be shared or come back to
    const params = new URLSearchParams(Object.entries(next).filter(([, v]) => v));
    const query = params.toString();
    window.history.replaceState(null, '', `${window.location.pathname}${query ? `?${query}` : ''}`);
  };

  // The chips set the room type straight away (and in the search form)
  const quick = (type: RoomType | 'all') => {
    setDraft((d) => ({ ...d, room: toRoom(type) }));
    apply({ ...search, room: toRoom(type) });
  };

  const reset = () => {
    setDraft(EMPTY_SEARCH);
    setAvailableOnly(false);
    apply(EMPTY_SEARCH);
  };

  const goTo = (p: number) => {
    setPage(p);
    // Back to the top of the results, with focus on the count
    const el = resultsRef.current;
    if (el) scrollToY(el.getBoundingClientRect().top + window.scrollY - 96);
    el?.focus({ preventScroll: true });
  };

  return (
    <>
      <section className="v3-frhero" aria-labelledby="v3-frhero-title">
        {/* The photo, to 61 into the search card (Figma: 429 of the hero's 530); the bar sits
            on it transparently until it has scrolled past */}
        <div ref={heroRef} className="v3-frhero__top">
          <div className="v3-frhero__bg" aria-hidden>
            <img src={hero} alt="" />
          </div>
          <div className="v3-page v3-frhero__text">
            <p className="type-eyebrow">Find a room</p>
            <h1 id="v3-frhero-title" className="type-h1 type-serif">
              Every room, across every EPIISOD
            </h1>
          </div>
        </div>

        <div className="v3-page">
          {/* Figma: Search bar, Surface=Solid */}
          <form
            className="v3-frhero__form"
            aria-label="Find a room"
            onSubmit={(e) => {
              e.preventDefault();
              apply(draft);
            }}
          >
            {SEARCH_FIELDS.map((field) => (
              <div key={field.key} className="v3-field">
                <span className="type-eyebrow v3-field__label" id={`v3-fr-${field.key}`}>
                  {field.label}
                </span>
                <Dropdown
                  className="v3-field__control"
                  labelledBy={`v3-fr-${field.key}`}
                  value={draft[field.key]}
                  options={[{ value: '', label: field.all }, ...field.options]}
                  onChange={(v) => setDraft({ ...draft, [field.key]: v })}
                />
              </div>
            ))}
            <button type="submit" className="btn btn--sm btn--primary v3-frhero__submit">
              Find a room
            </button>
          </form>
        </div>
      </section>

      <section className="v3-findrooms" aria-label="Rooms">
        <div className="v3-page">
          <p className="v3-findrooms__count" ref={resultsRef} tabIndex={-1} aria-live="polite">
            {results.length
              ? `${results.length} ${results.length === 1 ? 'room matches' : 'rooms match'} · from ${PROPERTY.currency}${from} / wk`
              : 'No rooms match'}
          </p>

          <RoomControls
            sort={sort}
            onSort={setSort}
            availableOnly={availableOnly}
            onAvailableOnly={setAvailableOnly}
            type={toType(search.room)}
            onType={quick}
            labels
          />

          {shown.length ? (
            <ul className="v3-rooms__list is-grid">
              {shown.map(({ room, property }) => (
                <li key={`${property}-${room.id}`}>
                  <RoomCard room={room} layout="grid" href={roomHref(room)} location={property} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="v3-rooms__empty">
              {search.city && search.city !== PROPERTY.city
                ? `Rooms in ${search.city} are coming soon. `
                : 'No rooms match these filters. '}
              <button type="button" onClick={reset}>
                Show all rooms
              </button>
            </p>
          )}

          {pages > 1 && <Pagination page={current} pages={pages} onChange={goTo} />}
        </div>
      </section>
    </>
  );
});

export default FindRooms;
