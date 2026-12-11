import { useEffect, useMemo, useRef, useState } from 'react';
import Icon, { type IconName } from '../Icon';
import PlaceMap, { type MapPlace } from './PlaceMap';
import { CATEGORIES, PROPERTY, type PlaceCategory } from './propertyData';
import { PLACES } from './places';
import './Location.css';
import { useVersionB } from './variant';

/** Walking pace for the "min. walk" estimates (m per minute) */
const WALK = 80;
const RADII = [
  { label: 'Any', m: Infinity },
  { label: '500 m', m: 500 },
  { label: '1 km', m: 1000 },
  { label: '2 km', m: 2000 },
  { label: '5 km', m: 5000 },
];

/** Straight-line distance between two points (m) */
function metres(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const r = 6371000;
  const rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad;
  const dLng = (b.lng - a.lng) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * r * Math.asin(Math.sqrt(h));
}

export const distanceLabel = (m: number) => (m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(1)} km`);
const walkLabel = (m: number) => `${Math.max(1, Math.round(m / WALK))} min. walk`;

const CATEGORY = Object.fromEntries(CATEGORIES.map((c) => [c.id, c])) as Record<
  PlaceCategory,
  { id: PlaceCategory; label: string; icon: IconName }
>;

/** Every place with its id, distance and category details, nearest first */
const ALL: MapPlace[] = PLACES.map((p, i) => {
  const m = metres(PROPERTY.center, p);
  return {
    ...p,
    id: String(i),
    metres: m,
    distance: distanceLabel(m),
    icon: CATEGORY[p.category].icon,
    categoryLabel: CATEGORY[p.category].label,
  };
}).sort((a, b) => a.metres - b.metres);

/**
 * Drag a row sideways with the mouse (touch and trackpads scroll it natively). A drag
 * that moves more than a few pixels doesn't count as a click on what it started on.
 */
function useDragScroll(ref: React.RefObject<HTMLElement>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let startX = 0;
    let startLeft = 0;
    let down = false;
    let moved = false;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true;
      moved = false;
      startX = e.clientX;
      startLeft = el.scrollLeft;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 4) {
        moved = true;
        el.setPointerCapture(e.pointerId);
        el.classList.add('is-dragging');
      }
      if (moved) el.scrollLeft = startLeft - dx;
    };
    const onUp = () => {
      down = false;
      el.classList.remove('is-dragging');
    };
    // Swallow the click that ends a drag
    const onClick = (e: MouseEvent) => {
      if (!moved) return;
      e.stopPropagation();
      e.preventDefault();
      moved = false;
    };
    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);
    el.addEventListener('click', onClick, true);
    return () => {
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
      el.removeEventListener('click', onClick, true);
    };
  }, [ref]);
}

/**
 * Figma: Location (75:8471; a place chosen 77:8007; the finder collapsed 77:9292). The
 * address over a full-width map of the neighbourhood. The finder (top left) counts the
 * places nearby and lists them nearest first, with a search and a distance filter; the
 * category chips along the top narrow the map and the list. Choosing a place, in the list
 * or on the map, lights its marker and opens its card with directions.
 */
export default function Location() {
  const b = useVersionB();
  const [category, setCategory] = useState<PlaceCategory | 'all'>('all');
  const [query, setQuery] = useState('');
  const [radius, setRadius] = useState(Infinity);
  // Open beside the map on larger screens; on a phone it would cover the map, so it starts closed
  const [open, setOpen] = useState(() => window.matchMedia('(min-width: 768px)').matches);
  const [selected, setSelected] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);
  useDragScroll(chipsRef);

  const inRange = useMemo(() => ALL.filter((p) => p.metres <= radius), [radius]);
  const places = useMemo(() => {
    const q = query.trim().toLowerCase();
    return inRange.filter((p) => (category === 'all' || p.category === category) && (!q || p.name.toLowerCase().includes(q)));
  }, [inRange, category, query]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: inRange.length };
    for (const p of inRange) c[p.category] = (c[p.category] ?? 0) + 1;
    return c;
  }, [inRange]);

  const select = (id: string | null, fromMap = false) => {
    setSelected(id);
    // A marker clicked on the map scrolls its row into view in the list
    if (id && fromMap) {
      requestAnimationFrame(() =>
        listRef.current?.querySelector(`[data-id="${id}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }),
      );
    }
  };

  const clear = () => {
    setCategory('all');
    setQuery('');
    setRadius(Infinity);
    setSelected(null);
  };

  return (
    <section id="location" className="v3-location" aria-labelledby="v3-location-title">
      <div className="v3-page v3-location__head">
        <h2 id="v3-location-title" className={`type-h2${b ? ' type-serif' : ''}`}>
          Location
        </h2>
        <p className="type-body-lg v3-location__address">
          <Icon name="mapPinLine" size={20} />
          {PROPERTY.address}
        </p>
      </div>

      <div className="v3-location__map">
        <PlaceMap places={places} selected={selected} onSelect={(id) => select(id, true)} />

        <div className="v3-location__overlay">
          {/* Figma: the finder (Input/TextInput 75:8356) */}
          <div className={`v3-finder${open ? '' : ' is-collapsed'}`}>
            <div className="v3-finder__head">
              <p className="type-body-lg v3-finder__count">
                <strong>{places.length}</strong> places <em>nearby</em>
              </p>
              {open && (
                <button type="button" className="v3-finder__clear" onClick={clear}>
                  <Icon name="arrowClockwise" size={14} />
                  Clear
                </button>
              )}
              <button
                type="button"
                className="v3-finder__toggle"
                aria-expanded={open}
                aria-controls="v3-finder-body"
                aria-label={open ? 'Hide the list of places' : 'Show the list of places'}
                onClick={() => setOpen(!open)}
              >
                <Icon name={open ? 'caretUp' : 'caretDown'} size={24} />
              </button>
            </div>

            {open && (
              <div className="v3-finder__body" id="v3-finder-body">
                <label className="v3-finder__search">
                  <Icon name="search" />
                  <span className="visually-hidden">Search places</span>
                  <input type="search" placeholder="Search places" value={query} onChange={(e) => setQuery(e.target.value)} />
                </label>

                <div className="v3-finder__within" role="group" aria-label="Within">
                  <span>Within</span>
                  {RADII.map((r) => (
                    <button
                      key={r.label}
                      type="button"
                      className={radius === r.m ? 'is-active' : ''}
                      aria-pressed={radius === r.m}
                      onClick={() => setRadius(r.m)}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>

                {/* data-lenis-prevent: the page's smooth scrolling leaves the list's own scroll alone */}
                <ul className="v3-finder__list" ref={listRef} data-lenis-prevent>
                  {places.map((p) => (
                    <li key={p.id} data-id={p.id}>
                      <button
                        type="button"
                        className={`v3-finder__place${selected === p.id ? ' is-selected' : ''}`}
                        aria-pressed={selected === p.id}
                        onClick={() => select(selected === p.id ? null : p.id)}
                      >
                        <span className="v3-finder__tile">
                          <Icon name={p.icon} />
                        </span>
                        <span className="v3-finder__text">
                          <span className="v3-finder__name">{p.name}</span>
                          <span className="v3-finder__meta">
                            <span>
                              <Icon name={p.icon} size={12} />
                              {p.categoryLabel}
                            </span>
                            <span>
                              <Icon name="path" size={12} />
                              {p.distance}
                            </span>
                            <span>
                              <Icon name="personSimpleWalk" size={12} />
                              {walkLabel(p.metres)}
                            </span>
                          </span>
                        </span>
                      </button>
                    </li>
                  ))}
                  {!places.length && <li className="v3-finder__none">No places match. Try a wider distance.</li>}
                </ul>
              </div>
            )}
          </div>

          {/* Category chips */}
          {/* Drag sideways (mouse), or swipe; sideways trackpad scrolls are left to the row */}
          <div className="v3-location__chips" role="group" aria-label="Category" ref={chipsRef} data-lenis-prevent-horizontal>
            {[{ id: 'all' as const, label: 'All', icon: 'mapTrifold' as IconName }, ...CATEGORIES].map((c) => (
              <button
                key={c.id}
                type="button"
                className={`v3-chip${category === c.id ? ' is-active' : ''}`}
                aria-pressed={category === c.id}
                onClick={() => {
                  setCategory(c.id);
                  setSelected(null);
                }}
              >
                <Icon name={c.icon} />
                {c.label}
                <span className="v3-chip__count">({counts[c.id] ?? 0})</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
