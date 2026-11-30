import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, TouchEvent } from 'react';
import Icon from './Icon';
import './LoopCarousel.css';

/**
 * A carousel that loops: the active item sits in the middle with the rest spread out
 * either side, and every item is placed by its distance from the active one. An item that
 * wraps round from one end to the other jumps without animating (it's off screen then).
 */
export function useLoop(count: number, start = 0) {
  const [active, setActive] = useState(start);
  // The active item of the previous render, to spot items that wrapped round
  const shown = useRef(start);
  useEffect(() => {
    shown.current = active;
  }, [active]);

  // Distance from the active item; even counts keep one more item on the right
  const offsetOf = (i: number, from: number) => {
    const d = (((i - from) % count) + count) % count;
    return d > Math.floor(count / 2) ? d - count : d;
  };

  const offsets = Array.from({ length: count }, (_, i) => offsetOf(i, active));
  const jumped = offsets.map((d, i) => Math.abs(d - offsetOf(i, shown.current)) > 1);

  const step = (dir: 1 | -1) => setActive((a) => (a + dir + count) % count);

  // Swipe on touch screens
  const touchX = useRef<number | null>(null);
  const swipe = {
    onTouchStart: (e: TouchEvent) => {
      touchX.current = e.touches[0].clientX;
    },
    onTouchEnd: (e: TouchEvent) => {
      if (touchX.current === null) return;
      const dx = e.changedTouches[0].clientX - touchX.current;
      touchX.current = null;
      if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
    },
  };

  /** Inline style for item i: its signed distance (--d), sign (--s) and size (--n) */
  const styleOf = (i: number) =>
    ({
      '--d': offsets[i],
      '--s': Math.sign(offsets[i]),
      '--n': Math.abs(offsets[i]),
      transition: jumped[i] ? 'none' : undefined,
    }) as CSSProperties;

  return { active, setActive, step, offsets, styleOf, swipe };
}

/** Figma: Carousel controls (Previous · progress bar · Next), Surface=Light. */
export function CarouselControls({
  active,
  count,
  step,
  label,
}: {
  active: number;
  count: number;
  step: (dir: 1 | -1) => void;
  /** What one item is, for the arrows' labels ("story" → "Previous story") */
  label: string;
}) {
  return (
    <div className="v3-carousel-controls">
      <button type="button" className="v3-arrow" aria-label={`Previous ${label}`} onClick={() => step(-1)}>
        <Icon name="caretLeft" size={24} />
      </button>
      <div
        className="v3-carousel-controls__bar"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={count}
        aria-valuenow={active + 1}
        aria-label={`${label} ${active + 1} of ${count}`}
      >
        <span style={{ width: `${((active + 1) / count) * 100}%` }} />
      </div>
      <button type="button" className="v3-arrow" aria-label={`Next ${label}`} onClick={() => step(1)}>
        <Icon name="caretRight" size={24} />
      </button>
    </div>
  );
}
