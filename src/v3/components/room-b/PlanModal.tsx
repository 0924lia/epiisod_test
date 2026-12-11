import { useState, type MouseEvent } from 'react';
import Icon from '../Icon';
import RoomModal from './RoomModal';

/**
 * Figma: floor plan pop-up (235:32862). The plan large on white in a 1200 card, "Click the
 * plan to zoom in." and DOWNLOAD FLOOR PLAN under it. A click zooms the plan to twice its
 * size at that point, which then follows the pointer; another click zooms back out.
 */
export default function PlanModal({
  src,
  alt,
  download,
  downloadName,
  onClose,
}: {
  src: string;
  alt: string;
  /** The file to download (the plan as drawn, upright) */
  download: string;
  downloadName: string;
  onClose: () => void;
}) {
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);

  const at = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 };
  };

  return (
    <RoomModal label="Floor plan" className="v3-planmodal" onClose={onClose}>
      <button
        type="button"
        className={`v3-planmodal__plan${zoom ? ' is-zoomed' : ''}`}
        aria-label={zoom ? 'Zoom out of the floor plan' : 'Zoom in on the floor plan'}
        aria-pressed={!!zoom}
        onClick={(e) => setZoom(zoom ? null : at(e))}
        onMouseMove={(e) => zoom && setZoom(at(e))}
      >
        <img src={src} alt={alt} style={zoom ? { transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined} />
      </button>
      <div className="v3-planmodal__foot">
        <p className="type-body">{zoom ? 'Move to look around; click again to zoom out.' : 'Click the plan to zoom in.'}</p>
        <a className="v3-roomb__action" href={download} download={downloadName}>
          <Icon name="download" />
          Download floor plan
        </a>
      </div>
    </RoomModal>
  );
}
