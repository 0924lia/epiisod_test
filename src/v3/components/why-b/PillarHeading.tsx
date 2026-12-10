import type { ReactNode } from 'react';
import SectionHeading from '../SectionHeading';

/**
 * Figma: the pillar sections' heading row (188:9880, 188:10740): the serif Section heading
 * on the left and its description on the right, 96 apart.
 */
export default function PillarHeading({
  id,
  eyebrow,
  headline,
  description,
}: {
  id: string;
  eyebrow: string;
  headline: ReactNode;
  description: string;
}) {
  return (
    <div className="v3-pillar-heading">
      <SectionHeading serif eyebrow={eyebrow} headline={<span id={id}>{headline}</span>} />
      <p className="type-body-lg v3-pillar-heading__description">{description}</p>
    </div>
  );
}
