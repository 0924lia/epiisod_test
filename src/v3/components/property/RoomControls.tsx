import { useEffect, useRef, useState } from 'react';
import Icon from '../Icon';
import type { RoomType } from './propertyData';

export const SORTS = [
  { id: 'none', label: 'Recommended' },
  { id: 'asc', label: 'Price: Low - High' },
  { id: 'desc', label: 'Price: High - Low' },
] as const;

export type SortId = (typeof SORTS)[number]['id'];
export type View = 'grid' | 'list';

/**
 * Figma: the rooms' view controls (property page Rooms 70:7722, Find a room 252:22953):
 * Grid or List, Sort by price, Only show available rooms, and the All / Studio / Shared
 * room type chips. labels: version B, with GRID / LIST written out and ROOM TYPE before the chips.
 */
export default function RoomControls({
  view,
  onView,
  sort,
  onSort,
  availableOnly,
  onAvailableOnly,
  type,
  onType,
  labels,
}: {
  /** Leave out to hide the Grid / List switch (Find a room shows the grid only) */
  view?: View;
  onView?: (v: View) => void;
  sort: SortId;
  onSort: (s: SortId) => void;
  availableOnly: boolean;
  onAvailableOnly: (on: boolean) => void;
  type: RoomType | 'all';
  onType: (t: RoomType | 'all') => void;
  labels?: boolean;
}) {
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  // Close the sort menu on a click elsewhere or Escape
  useEffect(() => {
    if (!sortOpen) return;
    const onDown = (e: PointerEvent) => !sortRef.current?.contains(e.target as Node) && setSortOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSortOpen(false);
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [sortOpen]);

  return (
    <div className="v3-rooms__controls">
      <div className="v3-rooms__view-controls">
        {view && (
          <div className={`v3-segment${labels ? ' has-labels' : ''}`} role="group" aria-label="View">
            <button
              type="button"
              className={view === 'grid' ? 'is-active' : ''}
              aria-pressed={view === 'grid'}
              aria-label="Grid view"
              onClick={() => onView?.('grid')}
            >
              <Icon name="squaresFour" size={24} />
              {labels && 'Grid'}
            </button>
            <button
              type="button"
              className={view === 'list' ? 'is-active' : ''}
              aria-pressed={view === 'list'}
              aria-label="List view"
              onClick={() => onView?.('list')}
            >
              <Icon name="listBullets" size={24} />
              {labels && 'List'}
            </button>
          </div>
        )}

        <div className="v3-rooms__sort" ref={sortRef}>
          <button
            type="button"
            className="v3-segment v3-rooms__sort-button"
            aria-haspopup="listbox"
            aria-expanded={sortOpen}
            onClick={() => setSortOpen(!sortOpen)}
          >
            <Icon name="sortAscending" size={24} />
            {sort === 'none' ? 'Sort' : SORTS.find((s) => s.id === sort)!.label}
          </button>
          {sortOpen && (
            <ul className="v3-dropdown v3-rooms__sort-menu" role="listbox" aria-label="Sort rooms">
              {SORTS.map((s) => (
                <li
                  key={s.id}
                  role="option"
                  aria-selected={sort === s.id}
                  className={`v3-dropdown__item${sort === s.id ? ' is-selected' : ''}`}
                  tabIndex={0}
                  onClick={() => {
                    onSort(s.id);
                    setSortOpen(false);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSort(s.id);
                      setSortOpen(false);
                    }
                  }}
                >
                  {s.label}
                  {sort === s.id && <Icon name="check" />}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Figma: Toggle */}
        <label className="v3-toggle">
          <input type="checkbox" role="switch" checked={availableOnly} onChange={(e) => onAvailableOnly(e.target.checked)} />
          <span className="v3-toggle__track" aria-hidden />
          Only show available rooms
        </label>
      </div>

      <div className="v3-rooms__quick" role="group" aria-label="Room type">
        {/* Version B: labelled, in its own sand box (Figma 238:10817) */}
        {labels && (
          <span className="v3-rooms__quick-label" aria-hidden>
            Room type
          </span>
        )}
        {(['all', 'Studio', 'Shared'] as const).map((t) => (
          <button
            key={t}
            type="button"
            className={`pill v3-rooms__chip${type === t ? ' is-active' : ''}`}
            aria-pressed={type === t}
            onClick={() => onType(t)}
          >
            {t === 'all' ? 'ALL' : t.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
}
