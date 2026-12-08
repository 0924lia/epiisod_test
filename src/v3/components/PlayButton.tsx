import './PlayButton.css';

/**
 * Figma: Play button (Size L 120, Surface On dark). A translucent circle with a faint ring
 * and two short bright arcs; on hover the arcs grow round until they close the ring.
 * While idle, the arcs travel slowly round the ring to draw the eye (stilled on hover,
 * focus and with reduced motion).
 */
export default function PlayButton({ onClick, label = 'Play video' }: { onClick: () => void; label?: string }) {
  return (
    <button type="button" className="v3-play" onClick={onClick} aria-label={label}>
      <svg className="v3-play__ring" viewBox="0 0 120 120" aria-hidden>
        <circle className="v3-play__track" cx="60" cy="60" r="59" />
        <circle className="v3-play__arc v3-play__arc--a" cx="60" cy="60" r="59" pathLength={360} />
        <circle className="v3-play__arc v3-play__arc--b" cx="60" cy="60" r="59" pathLength={360} />
      </svg>
      <span className="v3-play__label" aria-hidden>
        <span>Play</span>
        <span>Video</span>
      </span>
    </button>
  );
}
