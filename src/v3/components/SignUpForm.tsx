import { useEffect, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import Icon from './Icon';
import SectionHeading from './SectionHeading';

/**
 * A section's heading and sign-up form (Subscribe, Join the waitlist), with its sent
 * state (Figma 90:8300): once submitted, the heading becomes "Thank you!" with a line of
 * thanks and a RETURN button (On dark, white, over a photo; Primary on a light section)
 * that brings the empty form back.
 * Nothing is sent anywhere yet.
 */
export default function SignUpForm({
  eyebrow,
  headline,
  description,
  thanks,
  titleId,
  formClassName = '',
  surface = 'dark',
  serif = false,
  children,
}: {
  eyebrow: string;
  headline: ReactNode;
  description: ReactNode;
  /** The line under "Thank you!" */
  thanks: string;
  /** The heading's id, for the section's aria-labelledby */
  titleId: string;
  formClassName?: string;
  /** Dark over a photo (default), light on a sand section */
  surface?: 'light' | 'dark';
  /** Serif headline (Headings serif/h2) */
  serif?: boolean;
  /** The fields and the submit button */
  children: ReactNode;
}) {
  const [sent, setSent] = useState(false);
  const [round, setRound] = useState(0);
  const thanksRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const moved = useRef(false);

  // Move focus with the change, so keyboard and screen reader users land on what's new
  useEffect(() => {
    if (!moved.current) return;
    if (sent) thanksRef.current?.querySelector<HTMLElement>('.btn')?.focus();
    else formRef.current?.querySelector<HTMLElement>('input, select')?.focus();
  }, [sent]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    // TODO: send to the mailing list / waitlist once there's an endpoint
    moved.current = true;
    setSent(true);
  };

  return (
    <div className="v3-signup" aria-live="polite">
      {sent ? (
        <div className="v3-signup__state" ref={thanksRef} key="thanks">
          <SectionHeading
            align="center"
            surface={surface}
            serif={serif}
            eyebrow={eyebrow}
            headline={
              <span id={titleId}>
                Thank <em>you</em>!
              </span>
            }
            description={thanks}
          />
          <button
            type="button"
            className={`btn ${surface === 'dark' ? 'btn--primary-on-dark' : 'btn--primary'}`}
            onClick={() => {
              moved.current = true;
              setRound((r) => r + 1);
              setSent(false);
            }}
          >
            <Icon name="arrowCounterClockwise" size={20} />
            Return
          </button>
        </div>
      ) : (
        <div className="v3-signup__state" key={`form-${round}`}>
          <SectionHeading
            align="center"
            surface={surface}
            serif={serif}
            eyebrow={eyebrow}
            headline={<span id={titleId}>{headline}</span>}
            description={description}
          />
          {/* A fresh form each round, so it comes back empty */}
          <form ref={formRef} className={`v3-subscribe__form ${formClassName}`} onSubmit={submit}>
            {children}
          </form>
        </div>
      )}
    </div>
  );
}
