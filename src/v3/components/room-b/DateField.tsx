import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import Icon from '../Icon';

const DAY = 86400000;
const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const parse = (s: string) => {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
};
const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addDays = (d: Date, n: number) => startOfDay(new Date(d.getTime() + n * DAY + DAY / 2));
const sameMonth = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();

/**
 * The check-in date: a field like the Selects (Design System 32:10, S, calendar icon) that
 * opens a month calendar under it. Days from tomorrow can be picked; ‹ › change the month,
 * arrow keys move the day, Enter picks it, Escape closes. The value is "YYYY-MM-DD".
 */
export default function DateField({
  id,
  label,
  placeholder,
  value,
  onChange,
  error,
}: {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  error?: boolean;
}) {
  const min = addDays(new Date(), 1);
  const max = new Date(min.getFullYear() + 1, 11, 31);
  const chosen = value ? parse(value) : null;

  const [open, setOpen] = useState(false);
  const [focus, setFocus] = useState<Date>(chosen ?? min);
  const [month, setMonth] = useState<Date>(new Date((chosen ?? min).getFullYear(), (chosen ?? min).getMonth(), 1));
  const wrapRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const show = () => {
    const start = chosen ?? min;
    setFocus(start);
    setMonth(new Date(start.getFullYear(), start.getMonth(), 1));
    setOpen(true);
  };
  const close = (refocus = true) => {
    setOpen(false);
    if (refocus) buttonRef.current?.focus();
  };

  // Closes on a click outside it
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) close(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  // The day in focus takes keyboard focus
  useEffect(() => {
    if (open) gridRef.current?.querySelector<HTMLButtonElement>(`[data-day="${iso(focus)}"]`)?.focus();
  }, [open, focus, month]);

  const clamp = (d: Date) => (d < min ? min : d > max ? max : d);
  const moveTo = (d: Date) => {
    const c = clamp(d);
    setFocus(c);
    if (!sameMonth(c, month)) setMonth(new Date(c.getFullYear(), c.getMonth(), 1));
  };
  const pick = (d: Date) => {
    onChange(iso(d));
    close();
  };

  const onKey = (e: KeyboardEvent) => {
    const step: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (e.key in step) {
      e.preventDefault();
      moveTo(addDays(focus, step[e.key]));
    } else if (e.key === 'PageUp' || e.key === 'PageDown') {
      e.preventDefault();
      moveTo(new Date(focus.getFullYear(), focus.getMonth() + (e.key === 'PageUp' ? -1 : 1), focus.getDate()));
    } else if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      close();
    }
  };

  // The month's days, Monday first, padded to whole weeks
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const lead = (first.getDay() + 6) % 7;
  const daysIn = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells: (Date | null)[] = [
    ...Array(lead).fill(null),
    ...Array.from({ length: daysIn }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1)),
  ];
  while (cells.length % 7) cells.push(null);

  const canPrev = new Date(month.getFullYear(), month.getMonth(), 0) >= min;
  const canNext = new Date(month.getFullYear(), month.getMonth() + 1, 1) <= max;
  const shiftMonth = (n: number) => {
    const m = new Date(month.getFullYear(), month.getMonth() + n, 1);
    setMonth(m);
    setFocus(
      clamp(new Date(m.getFullYear(), m.getMonth(), Math.min(focus.getDate(), new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate()))),
    );
  };

  const shown = chosen?.toLocaleDateString('en-AU', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  const monthName = month.toLocaleDateString('en-AU', { month: 'long', year: 'numeric' });

  return (
    <div
      className={`v3-bookfield v3-datefield${error ? ' is-error' : ''}${value ? ' has-value' : ''}${open ? ' is-open' : ''}`}
      ref={wrapRef}
    >
      <span className="visually-hidden" id={`${id}-label`}>
        {label}
      </span>
      <div className="v3-bookfield__field">
        <Icon name="calendar" size={16} />
        <button
          ref={buttonRef}
          type="button"
          id={id}
          className="v3-datefield__button"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-labelledby={`${id}-label ${id}`}
          aria-invalid={error || undefined}
          aria-describedby={error ? `${id}-helper` : undefined}
          onClick={() => (open ? close() : show())}
        >
          {shown ?? placeholder}
        </button>
        <Icon name="caretDown" size={16} className="v3-bookfield__chevron" />
      </div>

      {open && (
        <div className="v3-datefield__calendar" role="dialog" aria-label={`Choose ${label.toLowerCase()}`} onKeyDown={onKey}>
          <div className="v3-datefield__head">
            <button
              type="button"
              className="v3-datefield__nav"
              aria-label="Previous month"
              disabled={!canPrev}
              onClick={() => shiftMonth(-1)}
            >
              <Icon name="caretLeft" size={16} />
            </button>
            <p className="v3-datefield__month" aria-live="polite">
              {monthName}
            </p>
            <button type="button" className="v3-datefield__nav" aria-label="Next month" disabled={!canNext} onClick={() => shiftMonth(1)}>
              <Icon name="caretRight" size={16} />
            </button>
          </div>
          <div className="v3-datefield__grid" role="grid" aria-label={monthName} ref={gridRef}>
            <div className="v3-datefield__row" role="row">
              {WEEKDAYS.map((w) => (
                <span key={w} className="v3-datefield__weekday" role="columnheader">
                  {w}
                </span>
              ))}
            </div>
            {Array.from({ length: cells.length / 7 }, (_, r) => (
              <div key={r} className="v3-datefield__row" role="row">
                {cells.slice(r * 7, r * 7 + 7).map((d, c) =>
                  d ? (
                    <span key={c} role="gridcell" aria-selected={value === iso(d)}>
                      <button
                        type="button"
                        data-day={iso(d)}
                        className={`v3-datefield__day${value === iso(d) ? ' is-selected' : ''}${iso(d) === iso(addDays(new Date(), 0)) ? ' is-today' : ''}`}
                        tabIndex={iso(d) === iso(focus) ? 0 : -1}
                        disabled={d < min || d > max}
                        aria-label={d.toLocaleDateString('en-AU', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                        onClick={() => pick(d)}
                      >
                        {d.getDate()}
                      </button>
                    </span>
                  ) : (
                    <span key={c} role="gridcell" />
                  ),
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {error && (
        <p className="v3-bookfield__helper" id={`${id}-helper`}>
          Please choose {label.toLowerCase()}.
        </p>
      )}
    </div>
  );
}
