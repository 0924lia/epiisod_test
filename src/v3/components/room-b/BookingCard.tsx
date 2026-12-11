import { useEffect, useRef, useState } from 'react';
import Icon, { type IconName } from '../Icon';
import { PROPERTY, type Room } from '../property/propertyData';
import DateField from './DateField';
import RoomModal from './RoomModal';
import { offersFor, termsFor, viewsOf, type RoomOffer, type ViewId } from './roomDetails';

/** Whole dollars, written XXX.00 as on the room cards */
const money = (n: number) => `${PROPERTY.currency} ${Math.round(n).toLocaleString('en-AU', { minimumFractionDigits: 2 })}`;

/** Figma: Select (Design System 32:10), size S with a leading icon; a native select underneath */
function Select({
  id,
  label,
  icon,
  placeholder,
  options,
  value,
  onChange,
  helper,
  error,
}: {
  id: string;
  label: string;
  icon: IconName;
  placeholder: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
  helper?: string;
  error?: boolean;
}) {
  return (
    <div className={`v3-bookfield${error ? ' is-error' : ''}${value ? ' has-value' : ''}`}>
      {/* No visible label (the placeholder says what to choose); still named for screen readers */}
      <label className="visually-hidden" htmlFor={id}>
        {label}
      </label>
      <div className="v3-bookfield__field">
        <Icon name={icon} size={16} />
        <select
          id={id}
          value={value}
          required
          aria-invalid={error || undefined}
          aria-describedby={helper || error ? `${id}-helper` : undefined}
          onChange={(e) => onChange(e.target.value)}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <Icon name="caretDown" size={16} className="v3-bookfield__chevron" />
      </div>
      {(helper || error) && (
        <p className="v3-bookfield__helper" id={`${id}-helper`}>
          {error ? `Please choose ${label.toLowerCase()}.` : helper}
        </p>
      )}
    </div>
  );
}

/**
 * Figma: Book this room (231:20952). Term, check-in date and (where the room has a choice)
 * the view, then the leading offer, the price from (with the Direct Debit saving) and BOOK.
 * BOOK asks for any field still empty.
 */
export default function BookingCard({ room }: { room: Room }) {
  const views = viewsOf(room);
  const [term, setTerm] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [view, setView] = useState<ViewId | ''>('');
  const [tried, setTried] = useState(false);
  const [promo, setPromo] = useState<RoomOffer | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState(false);

  // The price's shadow shows only while there's more of the form below it
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const check = () => setMore(el.scrollTop + el.clientHeight < el.scrollHeight - 1);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    el.addEventListener('scroll', check, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener('scroll', check);
    };
  }, []);
  const offers = offersFor(room);

  // The standard price, and 3% off it with Direct Debit (the room's sale price when it has one)
  const standard = room.was ?? room.price;
  const price = room.was ? room.price : standard * 0.97;
  const off = Math.round((1 - price / standard) * 100);

  const missing = { term: !term, checkIn: !checkIn, view: views.length > 0 && !view };
  const book = () => {
    setTried(true);
    const first = missing.term ? 'room-term' : missing.checkIn ? 'room-checkin' : missing.view ? 'room-view' : null;
    if (first) document.getElementById(first)?.focus();
  };
  const ready = !missing.term && !missing.checkIn && !missing.view;

  return (
    <aside className="v3-roomb__aside" aria-labelledby="v3-book-title">
      <form
        className="v3-book"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          book();
        }}
      >
        {/* The title stays */}
        <div className="v3-book__head">
          <h2 id="v3-book-title" className="v3-book__title">
            Book <em>this room</em>
          </h2>
        </div>

        {/* The fields and offers scroll together when the window is short; the price stays */}
        <div className="v3-book__scroll" ref={scrollRef} data-lenis-prevent>
          <div className="v3-book__fields">
            <Select
              id="room-term"
              label="Term"
              icon="calendarBlank"
              placeholder="Choose term"
              options={termsFor(room)}
              value={term}
              onChange={setTerm}
              error={tried && missing.term}
            />
            <DateField
              id="room-checkin"
              label="Check-in date"
              placeholder="Choose your check-in date"
              value={checkIn}
              onChange={setCheckIn}
              error={tried && missing.checkIn}
            />
            {views.length > 0 && (
              <Select
                id="room-view"
                label="Preferred room view"
                icon="window"
                placeholder="Select room view"
                options={views}
                value={view}
                onChange={(v) => setView(v as ViewId)}
                error={tried && missing.view}
              />
            )}
          </div>

          {/* The offers that apply; each opens its details */}
          <div className="v3-book__offer">
            <div className="v3-book__offer-head">
              <p className="v3-book__tag">
                <Icon name="lightning" size={14} />
                Exclusive offer
              </p>
              <p className="v3-book__count">{offers.length} offers</p>
            </div>
            <p className="v3-book__note">Prices shown are subject to eligibility verification for offers, discounts, and promotions.</p>
            <ul className="v3-book__offer-list">
              {offers.map((o, i) => (
                <li key={o.title}>
                  <button
                    type="button"
                    className={`v3-book__promo${i === 0 ? ' is-lead' : ''}`}
                    aria-haspopup="dialog"
                    onClick={() => setPromo(o)}
                  >
                    <Icon name="sealCheck" size={24} className="v3-book__promo-icon" />
                    <span className="v3-book__promo-title">{o.title}</span>
                    <Icon name="caretRight" size={24} className="v3-book__promo-go" />
                    <span className="v3-book__promo-line">{o.summary}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Always in view at the panel's foot */}
        <div className={`v3-book__foot${more ? ' has-more' : ''}`}>
          <div className="v3-book__pricing">
            <p className="v3-book__from">
              <span className="v3-book__from-label">From</span>
              {off > 0 && (
                <span className="v3-book__off">
                  <Icon name="tag" size={14} />
                  {off}% OFF with Direct Debit
                </span>
              )}
            </p>
            <div className="v3-book__total">
              <p className="v3-book__price">
                <strong>{money(price)}</strong>
                <span>wk/person</span>
              </p>
              {off > 0 && (
                <s className="v3-book__was">
                  <span className="visually-hidden">Standard price </span>
                  {money(standard)}
                </s>
              )}
            </div>
          </div>
          <button type="submit" className={`btn btn--primary v3-book__submit${ready ? '' : ' is-waiting'}`}>
            Book
          </button>
        </div>
      </form>

      {/* Figma: promo (235:26849) */}
      {promo && (
        <RoomModal label={`${promo.title}, offer details`} className="v3-promomodal" onClose={() => setPromo(null)}>
          <div className="v3-promomodal__head">
            <p className="type-eyebrow">{room.name}</p>
            <h2 className="type-h4 type-serif">
              Exclusive <em>offers</em>
            </h2>
          </div>
          <div className="v3-promomodal__card">
            <img src={promo.image} alt="" style={promo.position ? { objectPosition: promo.position } : undefined} />
            <div className="v3-promomodal__body">
              <h3 className="type-serif v3-promomodal__title">{promo.title}</h3>
              <ul className="type-body v3-promomodal__points">
                {promo.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </RoomModal>
      )}
    </aside>
  );
}
