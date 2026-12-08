import type { ReactNode } from 'react';
import './SectionHeading.css';

type Props = {
  /** Optional: some headings open without one */
  eyebrow?: string;
  /** h2 content; wrap the accent words in <em> (h2-italic) */
  headline: ReactNode;
  description?: ReactNode;
  /** Figma: CTAs (Primary + Secondary Button M); stack full width on mobile */
  actions?: ReactNode;
  align?: 'left' | 'center';
  surface?: 'light' | 'dark';
  /** Headings serif/h2 (Libre Baskerville) instead of the sans h2 */
  serif?: boolean;
  className?: string;
};

/** Figma: Section heading. Eyebrow · h2 (accent words in italic) · body-lg description · CTAs. */
export default function SectionHeading({ eyebrow, headline, description, actions, align = 'left', surface = 'light', serif = false, className = '' }: Props) {
  return (
    <div className={`section-heading section-heading--${align} section-heading--${surface} ${className}`}>
      {eyebrow && <p className="type-eyebrow section-heading__eyebrow">{eyebrow}</p>}
      <h2 className={`type-h2 ${serif ? 'type-serif ' : ''}section-heading__headline`}>{headline}</h2>
      {description && <p className="type-body-lg section-heading__description">{description}</p>}
      {actions && <div className="section-heading__actions">{actions}</div>}
    </div>
  );
}
