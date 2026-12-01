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

/**
 * Sideways gestures on a carousel's stage: a horizontal trackpad swipe (wheel deltaX) or a
 * mouse drag steps it one item. Vertical scrolling is left to the page. Pass the stage's ref.
 */
export function useCarouselGestures(ref: React.RefObject<HTMLElement>, step: (dir: 1 | -1) => void) {
  const stepRef = useRef(step);
  stepRef.current = step;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Trackpad: gather a sideways swipe, step once, then wait for the swipe's momentum to
    // die down before another step
    let sum = 0;
    let locked = false;
    let quiet = 0;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault(); // no browser back / forward swipe
      window.clearTimeout(quiet);
      quiet = window.setTimeout(() => {
        locked = false;
        sum = 0;
      }, 180);
      if (locked) return;
      sum += e.deltaX;
      if (Math.abs(sum) > 40) {
        stepRef.current(sum > 0 ? 1 : -1);
        locked = true;
        sum = 0;
      }
    };

    // Mouse: drag sideways past a threshold to step; a drag doesn't count as a click
    let startX: number | null = null;
    let dragged = false;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      startX = e.clientX;
      dragged = false;
    };
    const onMove = (e: PointerEvent) => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 6) {
        dragged = true;
        el.classList.add('is-dragging');
      }
      if (Math.abs(dx) > 60) {
        stepRef.current(dx < 0 ? 1 : -1);
        startX = e.clientX;
      }
    };
    const onUp = () => {
      startX = null;
      el.classList.remove('is-dragging');
    };
    const onClick = (e: MouseEvent) => {
      if (!dragged) return;
      e.preventDefault();
      e.stopPropagation();
      dragged = false;
    };
    const noImageDrag = (e: DragEvent) => e.preventDefault();

    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    el.addEventListener('click', onClick, true);
    el.addEventListener('dragstart', noImageDrag);
    return () => {
      window.clearTimeout(quiet);
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      el.removeEventListener('click', onClick, true);
      el.removeEventListener('dragstart', noImageDrag);
    };
  }, [ref]);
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
