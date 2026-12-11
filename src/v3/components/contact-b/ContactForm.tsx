import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import Dropdown from '../Dropdown';
import Icon from '../Icon';
import '../LoginModal.css';
import '../Subscribe.css';
import CountryPicker from './CountryPicker';
import { COUNTRIES } from './countries';

/** The phone field defaults to Australia */
const AU = COUNTRIES.find((c) => c.code === 'AU')!;

/** Figma: Contact form's choices (as on epiisod.com's contact form) */
const PROPERTIES = ['General enquiry', 'EPIISOD Macquarie Park', 'EPIISOD Bedford'];
const ROLES = ['Student', 'Parent / Guardian', 'Agent', 'Other'];
const ENQUIRIES = ['Book a Tour', 'Booking', 'General Enquiry', 'Media & Press', 'Partnership', 'Short term / Flexi Stay'];

/** Figma: Input / Select label row: the UPPERCASE eyebrow, then a red asterisk if required */
function Field({
  id,
  label,
  required,
  wide,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`v3-contact-form__field${wide ? ' is-wide' : ''}`}>
      <label className="type-eyebrow v3-contact-form__label" htmlFor={id}>
        {label}
        {required && (
          <span className="v3-contact-form__req" aria-hidden>
            *
          </span>
        )}
      </label>
      {children}
    </div>
  );
}

/** A Select that starts on its first choice (remounted with the form, so SEND ANOTHER resets it) */
function Select({ id, name, options }: { id: string; name: string; options: string[] }) {
  const [value, setValue] = useState(options[0]);
  return (
    <Dropdown
      id={id}
      name={name}
      options={options}
      value={value}
      onChange={setValue}
      buttonClassName="v3-input"
      className="v3-contact-form__dd"
    />
  );
}

/**
 * Figma: Contact form (32:78), Solid, on the Contact us hero (243:36448). Property · Name
 * and I am a · Email and Contact number (country picker) · Enquiry type · Message ·
 * Privacy consent · SUBMIT; two columns, stacked on phones. Once sent, a thank-you in the
 * card with SEND ANOTHER. Nothing is sent anywhere yet.
 */
export default function ContactForm() {
  const [country, setCountry] = useState(AU);
  const [agreed, setAgreed] = useState(false);
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState<string | null>(null);
  const [round, setRound] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  // Move focus with the change, so keyboard and screen reader users land on what's new
  useEffect(() => {
    if (!moved.current) return;
    cardRef.current?.querySelector<HTMLElement>(sent !== null ? '.btn' : 'select, input')?.focus();
  }, [sent]);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTried(true);
    if (!agreed) return;
    // TODO: send to the enquiries inbox once there's an endpoint
    const name = String(new FormData(e.currentTarget).get('name') ?? '')
      .trim()
      .split(/\s+/)[0];
    moved.current = true;
    setSent(name);
  };

  const again = () => {
    moved.current = true;
    setAgreed(false);
    setTried(false);
    setCountry(AU);
    setRound((r) => r + 1);
    setSent(null);
  };

  return (
    <div className="v3-contact-form" ref={cardRef} aria-live="polite">
      {sent !== null ? (
        <div className="v3-contact-form__sent">
          <h2 className="type-h3 type-serif">
            Thank <em>you</em>
            {sent ? `, ${sent}` : ''}!
          </h2>
          <p className="type-body-lg">We’ve got your enquiry and usually reply within one working day.</p>
          <button type="button" className="btn btn--primary" onClick={again}>
            Send another
          </button>
        </div>
      ) : (
        <form key={round} className="v3-contact-form__form" onSubmit={submit}>
          <p className="type-body-sm v3-contact-form__note">
            <span className="v3-contact-form__req">*</span> <em>Indicates a required field</em>
          </p>

          <Field id="v3-contact-property" label="Property inquiring for" wide>
            <Select id="v3-contact-property" name="property" options={PROPERTIES} />
          </Field>

          <Field id="v3-contact-name" label="Name" required>
            <input id="v3-contact-name" className="v3-input" name="name" placeholder="Your name" autoComplete="name" required />
          </Field>
          <Field id="v3-contact-role" label="I am a" required>
            <Select id="v3-contact-role" name="role" options={ROLES} />
          </Field>

          <Field id="v3-contact-email" label="Email address" required>
            <input
              id="v3-contact-email"
              className="v3-input"
              name="email"
              type="email"
              placeholder="Enter your email address"
              autoComplete="email"
              required
            />
          </Field>
          <Field id="v3-contact-phone" label="Contact number" required>
            {/* Figma: Phone input: flag and chevron (the country list), divider, dial code, number */}
            <span className="v3-input v3-contact-form__phone">
              <CountryPicker value={country} onChange={setCountry} />
              <span className="v3-contact-form__divider" aria-hidden />
              <span className="v3-contact-form__dial">{country.dial}</span>
              <input id="v3-contact-phone" name="phone" type="tel" placeholder="000 000 000" autoComplete="tel-national" required />
            </span>
          </Field>

          <Field id="v3-contact-type" label="Enquiry type" required wide>
            <Select id="v3-contact-type" name="enquiry" options={ENQUIRIES} />
          </Field>

          <Field id="v3-contact-message" label="Message" wide>
            <textarea
              id="v3-contact-message"
              className="v3-contact-form__message"
              name="message"
              placeholder="Anything you want to share…"
            />
          </Field>

          <div className="v3-contact-form__consent">
            <label className="v3-check">
              <input
                type="checkbox"
                required
                aria-invalid={tried && !agreed}
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
              />
              <span className="v3-check__box" aria-hidden>
                <Icon name="check" size={14} />
              </span>
              <span className="type-body-sm">
                I have read and agree to the <span className="v3-contact-form__link is-unlinked">Privacy Policy</span>, and consent to
                EPIISOD contacting me about this enquiry.<span className="v3-contact-form__req">*</span>
              </span>
            </label>
            {tried && !agreed && (
              <span className="type-body-sm v3-field__error">Please agree to the Privacy Policy to send your enquiry.</span>
            )}
          </div>

          <div className="v3-contact-form__actions">
            <button type="submit" className="btn btn--primary" onClick={() => setTried(true)}>
              Submit
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
