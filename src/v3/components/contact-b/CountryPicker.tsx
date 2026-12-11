import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import Icon from '../Icon';
import '../Dropdown.css';
import { COUNTRIES } from './countries';

export type Country = (typeof COUNTRIES)[number];

/** Flags from flag-icons (MIT), served as files so each loads only when it's shown */
export const flagOf = (code: string) => `/flags/${code.toLowerCase()}.svg`;

/**
 * Figma: Phone input's country picker. The flag and chevron open a list of every country,
 * each with its own flag, name and dial code (the Menu item look: sand on hover, the
 * chosen one in green with a check), and a search on top. Arrow keys move, Enter picks,
 * Escape or a click outside closes.
 */
export default function CountryPicker({ value, onChange }: { value: Country; onChange: (c: Country) => void }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLSpanElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/^\+/, '');
    if (!q) return COUNTRIES;
    return COUNTRIES.filter((c) => c.name.toLowerCase().includes(q) || c.dial.slice(1).startsWith(q) || c.code.toLowerCase() === q);
  }, [query]);

  // Opening: start on the chosen country
  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActive(Math.max(0, COUNTRIES.indexOf(value)));
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Keep the highlighted row in view
  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [active, open, matches]);

  const pick = (c: Country) => {
    onChange(c);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => Math.min(matches.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(0, i - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (matches[active]) pick(matches[active]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
      buttonRef.current?.focus();
    }
  };

  return (
    <span className={`v3-country${open ? ' is-open' : ''}`} ref={rootRef}>
      <input type="hidden" name="country" value={value.code} />
      <button
        ref={buttonRef}
        type="button"
        className="v3-country__button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Country: ${value.name} (${value.dial})`}
        onClick={() => setOpen(!open)}
      >
        <img src={flagOf(value.code)} alt="" width={24} height={18} />
        <Icon name="caretDown" size={16} />
      </button>

      {open && (
        <div className="v3-dropdown v3-country__menu">
          <input
            className="v3-input v3-country__search"
            type="search"
            placeholder="Search country or code"
            aria-label="Search countries"
            role="combobox"
            aria-expanded
            aria-controls={listId}
            aria-activedescendant={matches[active] ? `${listId}-${matches[active].code}` : undefined}
            value={query}
            autoFocus
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onKey}
          />
          <ul className="v3-country__list" id={listId} role="listbox" aria-label="Countries" ref={listRef} data-lenis-prevent>
            {matches.map((c, i) => {
              const selected = c.code === value.code;
              return (
                <li
                  key={c.code}
                  id={`${listId}-${c.code}`}
                  data-index={i}
                  role="option"
                  aria-selected={selected}
                  className={`v3-dropdown__item v3-dd__item v3-country__item${selected ? ' is-selected' : ''}${i === active ? ' is-active' : ''}`}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => pick(c)}
                >
                  <img src={flagOf(c.code)} alt="" width={24} height={18} loading="lazy" />
                  <span className="v3-dd__label">{c.name}</span>
                  <span className="v3-country__dial">{c.dial}</span>
                  {selected && <Icon name="check" size={16} />}
                </li>
              );
            })}
            {matches.length === 0 && <li className="v3-country__empty">No country found</li>}
          </ul>
        </div>
      )}
    </span>
  );
}
