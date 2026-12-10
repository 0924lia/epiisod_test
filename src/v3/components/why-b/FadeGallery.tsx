import { useEffect, useState } from 'react';
import FillImg from './FillImg';
import type { Crop } from './FillImg';

export type GalleryPhoto = { src: string; crop?: Crop };

/** How long each photo holds before the next fades in (ms) */
const HOLD = 4000;

/**
 * Figma: Image Gallery with its carousel dots (Why EPIISOD 199:11186, About 222:12674). Rounded
 * photos that cross-fade on their own, with dots over a dark fade at the bottom to pick one
 * (which stops the auto-advance). Size it through className.
 */
export default function FadeGallery({ photos, className = '' }: { photos: GalleryPhoto[]; className?: string }) {
  const [shown, setShown] = useState(0);
  const [paused, setPaused] = useState(false);

  // Move on every few seconds, unless the visitor has picked one or prefers less motion
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setTimeout(() => setShown((s) => (s + 1) % photos.length), HOLD);
    return () => window.clearTimeout(t);
  }, [shown, paused, photos.length]);

  return (
    <div className={`v3-fade-gallery ${className}`}>
      {photos.map((p, i) => (
        <div key={i} className={`v3-fade-gallery__slide${i === shown ? ' is-shown' : ''}`} aria-hidden={i !== shown}>
          <FillImg src={p.src} crop={p.crop} />
        </div>
      ))}
      <div className="v3-fade-gallery__dots">
        {photos.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`v3-fade-gallery__dot${i === shown ? ' is-active' : ''}`}
            aria-label={`Photo ${i + 1} of ${photos.length}`}
            aria-current={i === shown}
            onClick={() => {
              setPaused(true);
              setShown(i);
            }}
          />
        ))}
      </div>
    </div>
  );
}
