import { useEffect, useId, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { setScrollLocked } from '../../lib/smoothScroll';
import Icon from './Icon';
import './LoginModal.css';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Figma (Design System 2.0): Login (209:165). The "Let's get started" modal that opens from
 * LOG IN: email, remember me, can't-recall link, Privacy Policy consent, GET STARTED. It sits
 * on the scrim, locks the page, traps focus, and closes with ✕, Escape or a click outside,
 * handing focus back to LOG IN. GET STARTED is always available; pressing it with a missing
 * or invalid email, or the consent box unticked, shows the message and moves focus there.
 *
 * Sending the one-time PIN (and the PIN step itself) isn't built yet: submitting does nothing.
 */
export default function LoginModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState('');
  const [remember, setRemember] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [touched, setTouched] = useState(false);
  const id = useId();

  const valid = EMAIL.test(email.trim());

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    setScrollLocked(true);
    emailRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab' || !dialogRef.current) return;
      // Keep focus inside the modal
      const items = [...dialogRef.current.querySelectorAll<HTMLElement>('button, input, a[href]')].filter((el) => !el.hasAttribute('disabled'));
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      setScrollLocked(false);
      opener?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    // Point to the first thing that still needs fixing
    if (!valid) {
      emailRef.current?.focus();
      return;
    }
    if (!agreed) {
      consentRef.current?.focus();
      return;
    }
    // TODO: request the one-time PIN, then show the PIN step (Figma: Login, Step=PIN)
  };

  return (
    <div className="v3-login" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={dialogRef} className="v3-login__card" role="dialog" aria-modal="true" aria-labelledby={`${id}-title`} aria-describedby={`${id}-desc`}>
        <button type="button" className="v3-login__close" aria-label="Close" onClick={onClose}>
          <Icon name="close" size={20} />
        </button>

        <div className="v3-login__heading">
          <p className="type-eyebrow v3-login__eyebrow">Log in</p>
          <h2 className="type-h2" id={`${id}-title`}>
            Let's get <em>started</em>
          </h2>
          <p className="type-body v3-login__desc" id={`${id}-desc`}>
            Enter your email address to proceed. We'll send you a one-time PIN to verify your identity. If you already have an account,
            we'll pick up right where you left off.
          </p>
        </div>

        <form className="v3-login__form" onSubmit={submit} noValidate>
          {/* Figma: Input, Size M, Required, leading envelope */}
          <label className="v3-field">
            <span className="type-eyebrow v3-field__label">
              Email address<span className="v3-field__required" aria-hidden>*</span>
            </span>
            <span className={`v3-field__box${touched && !valid ? ' is-error' : ''}`}>
              <Icon name="envelope" size={20} />
              <input
                ref={emailRef}
                type="email"
                name="email"
                autoComplete="email"
                inputMode="email"
                placeholder="you@example.com"
                required
                aria-invalid={touched && !valid}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => email && setTouched(true)}
              />
            </span>
            {touched && !valid && <span className="type-body-sm v3-field__error">Enter a valid email address.</span>}
          </label>

          <div className="v3-login__options">
            <label className="v3-check">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
              <span className="v3-check__box" aria-hidden>
                <Icon name="check" size={14} />
              </span>
              <span className="type-body-sm">Remember my login</span>
            </label>
            {/* Text button, Link small, Brand. Not linked until the recovery flow is designed */}
            <span className="type-body-sm v3-login__link is-unlinked">Can't recall which email you used?</span>
          </div>

          <label className="v3-check">
            <input
              ref={consentRef}
              type="checkbox"
              required
              aria-invalid={touched && !agreed}
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
            />
            <span className="v3-check__box" aria-hidden>
              <Icon name="check" size={14} />
            </span>
            <span className="type-body-sm">
              I have read, understood and agree to the <span className="v3-login__link is-unlinked">Privacy Policy</span> of EPIISOD
            </span>
          </label>
          {touched && !agreed && <span className="type-body-sm v3-field__error">Please agree to the Privacy Policy to continue.</span>}

          <button type="submit" className="btn btn--primary v3-login__submit">
            Get started
          </button>
        </form>
      </div>
    </div>
  );
}
