import { useMemo, useState } from 'react';
import Icon, { type IconName } from '../Icon';
import PlaceMap, { type MapPlace } from '../property/PlaceMap';
import { distanceLabel } from '../property/Location';
import { PLACES } from '../property/places';
import { CATEGORIES, PROPERTY, type PlaceCategory } from '../property/propertyData';
import Location from '../property/Location';
import '../property/Location.css';
import RoomModal from './RoomModal';

const CATEGORY = Object.fromEntries(CATEGORIES.map((c) => [c.id, c])) as Record<
  PlaceCategory,
  { id: PlaceCategory; label: string; icon: IconName }
>;

/** Straight-line distance between two points (m) */
function metres(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad;
  const dLng = (b.lng - a.lng) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371000 * Math.asin(Math.sqrt(h));
}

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
 * Figma: Location (232:24090). The address over the neighbourhood map, the same map as the
 * property page: the EPIISOD marker and card, a marker per place (click one for its card and
 * directions), zoom and back-to-EPIISOD controls, and the category chips along the bottom.
 * The button top right opens the property page's location (with the finder) in a modal.
 */
export default function RoomLocation() {
  const [category, setCategory] = useState<PlaceCategory | 'all'>('all');
  const [selected, setSelected] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);

  const places = useMemo(() => ALL.filter((p) => category === 'all' || p.category === category), [category]);
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: ALL.length };
    for (const p of ALL) c[p.category] = (c[p.category] ?? 0) + 1;
    return c;
  }, []);

  return (
    <div className="v3-roomb__block v3-roomb__location" id="room-location">
      <h2 className="type-eyebrow v3-roomb__eyebrow">Location</h2>
      <div className="v3-roomb__stack">
        <p className="type-body-lg v3-roomb__address">
          <Icon name="mapPinLine" size={20} />
          {PROPERTY.address}
        </p>
        <div className="v3-roomb__map">
          <PlaceMap places={places} selected={selected} onSelect={setSelected} />
          <button
            type="button"
            className="v3-roomb__mapfull"
            aria-label="Expand the map"
            aria-haspopup="dialog"
            onClick={() => setExpanded(true)}
          >
            <Icon name="expand" size={24} />
          </button>
          <div className="v3-roomb__chips" role="group" aria-label="Category" data-lenis-prevent-horizontal>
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

      {/* Figma: location pop-up (235:30991): the property page's map, with the list of places nearby */}
      {expanded && (
        <RoomModal label={`Map of places near ${PROPERTY.brand} ${PROPERTY.place}`} size="map" onClose={() => setExpanded(false)}>
          <Location />
          <button type="button" className="v3-roomb__mapshrink" aria-label="Back to the room" onClick={() => setExpanded(false)}>
            <Icon name="collapse" size={24} />
          </button>
        </RoomModal>
      )}
    </div>
  );
}
