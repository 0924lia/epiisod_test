import { useEffect, useRef, useState } from 'react';
import { setScrollLocked } from '../../../lib/smoothScroll';
import Icon from '../Icon';

/**
 * A full-screen viewer for the room's photos or its floor plan: arrows (and ← →) step
 * through them, Esc or × closes it and focus goes back to what opened it.
 */
export default function Lightbox({
  images,
  start = 0,
  label,
  contain = false,
  onClose,
}: {
  images: { src: string; alt: string }[];
  start?: number;
  label: string;
  /** Floor plans: on a light panel, never cropped */
  contain?: boolean;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(start);
  const closeRef = useRef<HTMLButtonElement>(null);
  const count = images.length;
  const go = (d: number) => setIndex((i) => (i + d + count) % count);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    setScrollLocked(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && count > 1) go(-1);
      if (e.key === 'ArrowRight' && count > 1) go(1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      setScrollLocked(false);
      opener?.focus();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const image = images[index];
  return (
    <div className={`v3-lightbox${contain ? ' is-plan' : ''}`} role="dialog" aria-modal="true" aria-label={label} onClick={onClose}>
      <button ref={closeRef} type="button" className="v3-lightbox__close" aria-label="Close" onClick={onClose}>
        <Icon name="close" size={24} />
      </button>
      <figure className="v3-lightbox__stage" onClick={(e) => e.stopPropagation()}>
        <img src={image.src} alt={image.alt} />
      </figure>
      {count > 1 && (
        <div className="v3-lightbox__controls" onClick={(e) => e.stopPropagation()}>
          <button type="button" className="v3-arrow" aria-label="Previous photo" onClick={() => go(-1)}>
            <Icon name="caretLeft" size={24} />
          </button>
          <p className="type-body v3-lightbox__counter" aria-live="polite">
            {String(index + 1).padStart(2, '0')}/{String(count).padStart(2, '0')}
          </p>
          <button type="button" className="v3-arrow" aria-label="Next photo" onClick={() => go(1)}>
            <Icon name="caretRight" size={24} />
          </button>
        </div>
      )}
    </div>
  );
}
