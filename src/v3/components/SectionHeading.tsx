import type { ReactNode } from 'react';
import './SectionHeading.css';

type Props = {
  eyebrow: string;
  /** h2 content; wrap the accent words in <em> (h2-italic) */
  headline: ReactNode;
  description?: ReactNode;
  /** Figma: CTAs (Primary + Secondary Button M); stack full width on mobile */
  actions?: ReactNode;
  align?: 'left' | 'center';
  surface?: 'light' | 'dark';
  className?: string;
};

/** Figma: Section heading. Eyebrow · h2 (accent words in italic) · body-lg description · CTAs. */
export default function SectionHeading({ eyebrow, headline, description, actions, align = 'left', surface = 'light', className = '' }: Props) {
  return (
    <div className={`section-heading section-heading--${align} section-heading--${surface} ${className}`}>
      <p className="type-eyebrow section-heading__eyebrow">{eyebrow}</p>
      <h2 className="type-h2 section-heading__headline">{headline}</h2>
      {description && <p className="type-body-lg section-heading__description">{description}</p>}
      {actions && <div className="section-heading__actions">{actions}</div>}
    </div>
  );
}
