import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { setScrollLocked } from '../../../lib/smoothScroll';
import Icon from '../Icon';

/**
 * A modal on the scrim (like the login modal): locks the page, keeps focus inside, closes
 * with ✕, Escape or a click outside, and hands focus back to what opened it.
 */
export default function RoomModal({
  label,
  size = 'md',
  className,
  onClose,
  children,
}: {
  label: string;
  /** md: a 720 card; map: the 1200 × 624 map (its close at the window's top right) */
  size?: 'md' | 'map';
  /** Extra class on the card */
  className?: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    setScrollLocked(true);
    cardRef.current?.querySelector<HTMLElement>('.v3-roommodal__close')?.focus();
    const onKey = (e: KeyboardEvent) => {
      // (an Escape a menu inside already used, to close itself, leaves the modal open)
      if (e.key === 'Escape' && !e.defaultPrevented) closeRef.current();
      if (e.key !== 'Tab' || !cardRef.current) return;
      const items = [...cardRef.current.querySelectorAll<HTMLElement>('button, input, select, a[href]')].filter(
        (el) => !el.hasAttribute('disabled') && el.offsetParent !== null,
      );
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
  }, []);

  // On the page's root, so no sticky or stacked parent can keep it under the section bar
  return createPortal(
    <div className={`v3-roommodal is-${size}`} onClick={onClose}>
      <div
        ref={cardRef}
        className={`v3-roommodal__card${className ? ` ${className}` : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
      >
        <button type="button" className="v3-roommodal__close" aria-label="Close" onClick={onClose}>
          <Icon name="close" size={20} />
        </button>
        {children}
      </div>
    </div>,
    document.body,
  );
}
