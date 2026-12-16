import { VIDEO_ID } from '../BrandFilm';
import RoomModal from '../room-b/RoomModal';
import '../room-b/RoomB.css';
import { PROPERTY } from './propertyData';
import './TourModal.css';

/**
 * The property video in a pop-up, the same window as the tour's (scrim, close at the top
 * right, Escape or a click outside). It waits for play to be pressed. For now it's the brand film
 * from the homepage until Macquarie Park has its own.
 */
export default function VideoModal({ onClose }: { onClose: () => void }) {
  return (
    <RoomModal label={`Property video, ${PROPERTY.brand} ${PROPERTY.place}`} size="map" className="v3-videomodal" onClose={onClose}>
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?rel=0&modestbranding=1&playsinline=1`}
        title={`${PROPERTY.brand} ${PROPERTY.place} video`}
        allow="encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
      />
    </RoomModal>
  );
}
