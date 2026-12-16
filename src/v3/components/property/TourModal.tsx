import { useRef, useState, type KeyboardEvent } from 'react';
import RoomModal from '../room-b/RoomModal';
import '../room-b/RoomB.css';
import { PROPERTY } from './propertyData';
import { TOURS, tourSrc } from './tours';
import './TourModal.css';

const GROUPS = [
  { title: 'Rooms', tours: TOURS.filter((t) => !t.space) },
  { title: 'Shared spaces', tours: TOURS.filter((t) => t.space) },
];

/**
 * The 360 virtual tour in a pop-up rather than a new tab: the same window as the room page's
 * map (scrim, close at the top right, Escape or a click outside). Tabs switch between the
 * tours: down the side on desktop, under the rooms and the shared spaces (the chosen one a
 * mahogany pill, like the section bar); across the top on phones, swiped sideways. Arrow
 * keys move between them. The Matterport tour fills the rest.
 */
export default function TourModal({ start, onClose }: { start?: string; onClose: () => void }) {
  const [id, setId] = useState(start && TOURS.some((t) => t.id === start) ? start : TOURS[0].id);
  const tour = TOURS.find((t) => t.id === id)!;
  const listRef = useRef<HTMLDivElement>(null);

  const select = (next: string, focus = false) => {
    setId(next);
    const tab = listRef.current?.querySelector<HTMLElement>(`[data-tour="${next}"]`);
    if (focus) tab?.focus();
    tab?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };

  const onKey = (e: KeyboardEvent) => {
    const i = TOURS.findIndex((t) => t.id === id);
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (step) {
      e.preventDefault();
      select(TOURS[(i + step + TOURS.length) % TOURS.length].id, true);
    } else if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      select(TOURS[e.key === 'Home' ? 0 : TOURS.length - 1].id, true);
    }
  };

  return (
    <RoomModal label={`360 virtual tour, ${PROPERTY.brand} ${PROPERTY.place}`} size="map" className="v3-tourmodal" onClose={onClose}>
      <div className="v3-tourmodal__side">
        <div className="v3-tourmodal__title">
          <p className="type-eyebrow">360 virtual tour</p>
          <h2 className="type-h5 type-serif">
            {PROPERTY.brand} {PROPERTY.place}
          </h2>
        </div>
        <div className="v3-tourmodal__tabs" role="tablist" aria-label="Tours" ref={listRef} onKeyDown={onKey} data-lenis-prevent>
          {GROUPS.map((g) => (
            <div key={g.title} className="v3-tourmodal__group" role="presentation">
              <p className="type-eyebrow v3-tourmodal__group-title" role="presentation">
                {g.title}
              </p>
              {g.tours.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  data-tour={t.id}
                  id={`v3-tour-tab-${t.id}`}
                  aria-selected={t.id === id}
                  aria-controls="v3-tour-panel"
                  tabIndex={t.id === id ? 0 : -1}
                  className={`v3-tourmodal__tab${t.id === id ? ' is-active' : ''}`}
                  onClick={() => select(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="v3-tourmodal__frame" role="tabpanel" id="v3-tour-panel" aria-labelledby={`v3-tour-tab-${tour.id}`}>
        <iframe
          key={tour.model}
          src={tourSrc(tour)}
          title={`${tour.label}, 360 virtual tour`}
          allow="fullscreen; xr-spatial-tracking; gyroscope; accelerometer"
          allowFullScreen
        />
      </div>
    </RoomModal>
  );
}
