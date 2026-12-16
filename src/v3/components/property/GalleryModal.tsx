import { useEffect, useRef, useState } from 'react';
import Icon from '../Icon';
import RoomModal from '../room-b/RoomModal';
import '../room-b/RoomB.css';
import { GALLERY } from './gallery';
import { PROPERTY } from './propertyData';
import './TourModal.css';

/**
 * See all photos, in a pop-up (the same window as the tour and the video): the chosen photo
 * large, with its caption, count and arrows (← → too), and every photo below as a row of
 * small squares to jump to, the chosen one outlined and kept in view.
 */
export default function GalleryModal({ onClose }: { onClose: () => void }) {
  const [index, setIndex] = useState(0);
  const stripRef = useRef<HTMLUListElement>(null);
  const count = GALLERY.length;
  const go = (d: number) => setIndex((i) => (i + d + count) % count);
  const photo = GALLERY[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the chosen square in view
  useEffect(() => {
    stripRef.current?.children[index]?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
  }, [index]);

  return (
    <RoomModal label={`Photos of ${PROPERTY.brand} ${PROPERTY.place}`} size="map" className="v3-gallerymodal" onClose={onClose}>
      <figure className="v3-gallerymodal__stage">
        <img key={photo.src} src={photo.src} alt={photo.caption} />
        <button type="button" className="v3-arrow v3-gallerymodal__prev" aria-label="Previous photo" onClick={() => go(-1)}>
          <Icon name="caretLeft" size={24} />
        </button>
        <button type="button" className="v3-arrow v3-gallerymodal__next" aria-label="Next photo" onClick={() => go(1)}>
          <Icon name="caretRight" size={24} />
        </button>
      </figure>
      <div className="v3-gallerymodal__foot">
        <p className="v3-gallerymodal__caption" aria-live="polite">
          <span>{photo.caption}</span>
          <span className="v3-gallerymodal__count">
            {index + 1} / {count}
          </span>
        </p>
        <ul className="v3-gallerymodal__strip" ref={stripRef} aria-label="All photos" data-lenis-prevent>
          {GALLERY.map((p, i) => (
            <li key={p.src}>
              <button
                type="button"
                className={`v3-gallerymodal__thumb${i === index ? ' is-active' : ''}`}
                aria-label={`${p.caption}, photo ${i + 1} of ${count}`}
                aria-current={i === index || undefined}
                onClick={() => setIndex(i)}
              >
                <img src={p.src} alt="" loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </RoomModal>
  );
}
