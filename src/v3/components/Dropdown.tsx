import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import Icon from './Icon';
import './Dropdown.css';

/** divider: a hairline above this choice, to start a new group */
export type DropdownOption = string | { value: string; label: string; divider?: boolean };

const valueOf = (o: DropdownOption) => (typeof o === 'string' ? o : o.value);
const labelOf = (o: DropdownOption) => (typeof o === 'string' ? o : o.label);

/**
 * Figma: Select (32:10) and its Menu. Every dropdown on the site: the field (styled by
 * where it sits: glass on the hero, sand in the room search, white on forms) opens the
 * Menu under it (or over it, for the booking bar at the foot of the screen): the sand surface
 * on the highlighted row, the chosen one in green with a check. Opening flips the chevron.
 * Arrow keys, Home and End move, Enter or Space picks, Escape, Tab or a click outside
 * closes. With a name, the value goes with the form through a hidden input.
 */
export default function Dropdown({
  id,
  name,
  value,
  options,
  onChange,
  placeholder,
  className = '',
  buttonClassName = '',
  chevronClassName = '',
  chevronSize = 20,
  placement = 'down',
  label,
  labelledBy,
  describedBy,
  invalid,
  tabIndex,
}: {
  id?: string;
  name?: string;
  value: string;
  options: DropdownOption[];
  onChange: (v: string) => void;
  /** Shown (muted) while nothing is chosen */
  placeholder?: string;
  /** On the wrapper; is-open is added while the menu shows */
  className?: string;
  buttonClassName?: string;
  chevronClassName?: string;
  chevronSize?: number;
  /** up: always open above the field; down (default) opens below unless there isn't room */
  placement?: 'down' | 'up';
  /** The field's name for screen readers, when no visible label points at it */
  label?: string;
  labelledBy?: string;
  describedBy?: string;
  invalid?: boolean;
  tabIndex?: number;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLSpanElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();

  // Where the menu opens: under the field, or over it when there isn't room below (in the
  // window, or in a section that clips its content), and how tall it can be there
  const [fit, setFit] = useState({ up: placement === 'up', max: 296 });
  const measure = () => {
    const button = buttonRef.current;
    if (!button) return;
    const r = button.getBoundingClientRect();
    let top = 0;
    let bottom = window.innerHeight;
    for (let el = rootRef.current?.parentElement; el && el !== document.body; el = el.parentElement) {
      const cs = getComputedStyle(el);
      if (cs.overflowY === 'visible' && cs.clipPath === 'none') continue;
      const b = el.getBoundingClientRect();
      top = Math.max(top, b.top);
      bottom = Math.min(bottom, b.bottom);
    }
    // …and under any bar pinned to the top of the screen (the main nav, a section bar)
    for (const bar of document.querySelectorAll<HTMLElement>('.v3-nav, .v3-subnav')) {
      const b = bar.getBoundingClientRect();
      if (b.height && b.top < 120 && b.bottom < r.top) top = Math.max(top, b.bottom);
    }
    const need = Math.min(296, options.length * 40 + 16);
    const below = bottom - r.bottom - 16;
    const above = r.top - top - 16;
    const up = placement === 'up' || (below < need && above > below);
    setFit({ up, max: Math.max(136, Math.min(296, up ? above : below)) });
  };
  const toggle = (to: boolean) => {
    if (to) measure();
    setOpen(to);
  };

  const current = options.find((o) => valueOf(o) === value);
  const shown = current ? labelOf(current) : (placeholder ?? '');

  useEffect(() => {
    if (!open) return;
    setActive(
      Math.max(
        0,
        options.findIndex((o) => valueOf(o) === value),
      ),
    );
    listRef.current?.focus({ preventScroll: true });
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Keep the highlighted row in view
  useEffect(() => {
    if (open) listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [active, open]);

  const pick = (o: DropdownOption) => {
    onChange(valueOf(o));
    setOpen(false);
    buttonRef.current?.focus();
  };

  const onButtonKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      toggle(true);
    }
  };

  const onListKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => Math.min(options.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(0, i - 1));
    } else if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      setActive(e.key === 'Home' ? 0 : options.length - 1);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (options[active] !== undefined) pick(options[active]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
      buttonRef.current?.focus();
    } else if (e.key === 'Tab') {
      setOpen(false);
    }
  };

  return (
    <span className={`v3-dd${fit.up ? ' is-up' : ''}${open ? ' is-open' : ''} ${className}`} ref={rootRef}>
      {name && <input type="hidden" name={name} value={value} />}
      <button
        ref={buttonRef}
        id={id}
        type="button"
        className={`v3-dd__button ${buttonClassName}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        aria-invalid={invalid || undefined}
        tabIndex={tabIndex}
        onClick={() => toggle(!open)}
        onKeyDown={onButtonKey}
      >
        <span className={`v3-dd__value${current ? '' : ' is-placeholder'}`}>{shown}</span>
        <Icon name="caretDown" size={chevronSize} className={`v3-dd__chevron ${chevronClassName}`} />
      </button>

      {open && (
        <ul
          ref={listRef}
          className="v3-dropdown v3-dd__menu"
          style={{ maxHeight: fit.max }}
          id={listId}
          role="listbox"
          aria-label={label}
          aria-labelledby={label ? undefined : (labelledBy ?? id)}
          tabIndex={-1}
          aria-activedescendant={`${listId}-${active}`}
          onKeyDown={onListKey}
          data-lenis-prevent
        >
          {options.map((o, i) => {
            const selected = valueOf(o) === value;
            return [
              typeof o !== 'string' && o.divider && <li key={`${valueOf(o)}-divider`} className="v3-dd__divider" role="separator" />,
              <li
                key={valueOf(o)}
                id={`${listId}-${i}`}
                data-index={i}
                role="option"
                aria-selected={selected}
                className={`v3-dropdown__item v3-dd__item${selected ? ' is-selected' : ''}${i === active ? ' is-active' : ''}`}
                onMouseEnter={() => setActive(i)}
                onClick={() => pick(o)}
              >
                <span className="v3-dd__label">{labelOf(o)}</span>
                {selected && <Icon name="check" size={16} />}
              </li>,
            ];
          })}
        </ul>
      )}
    </span>
  );
}
