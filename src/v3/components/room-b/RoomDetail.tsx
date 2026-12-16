import { useState } from 'react';
import Icon from '../Icon';
import { PROPERTY, type Room } from '../property/propertyData';
import BookingCard from './BookingCard';
import Lightbox from './Lightbox';
import PlanModal from './PlanModal';
import RoomFaqs from './RoomFaqs';
import TourModal from '../property/TourModal';
import { tourForRoom } from '../property/tours';
import RoomLocation from './RoomLocation';
import RoomSubnav, { goToRoomSection } from './RoomSubnav';
import { AMENITIES, VIEWS, detailOf, planOf, viewsOf } from './roomDetails';
import './RoomB.css';

/**
 * Figma: epiisod-life@epiisod-property-detail (231:20919). The room on the left: its
 * photos (SEE ALL opens them full screen), overview, what's included, floor plan and
 * location; beside it, kept in view as the page scrolls, the booking card.
 */
export default function RoomDetail({ room }: { room: Room }) {
  const detail = detailOf(room);
  const views = viewsOf(room).filter((v) => VIEWS[v].image);
  const plan = planOf(room);
  const [viewer, setViewer] = useState<{ kind: 'photos'; start: number } | { kind: 'plan' } | { kind: 'tour' } | null>(null);
  const [copied, setCopied] = useState(false);

  const photos = detail.gallery.map((src, i) => ({ src, alt: `${room.name}, photo ${i + 1} of ${detail.gallery.length}` }));

  const toPlan = () => goToRoomSection('room-floorplan');

  // Share: the phone's share sheet where there is one, otherwise copy the link
  const share = async () => {
    const data = { title: `${room.name} | ${PROPERTY.brand} ${PROPERTY.place}`, url: window.location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else {
        await navigator.clipboard.writeText(data.url);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      /* cancelled or blocked: nothing to do */
    }
  };

  return (
    <section className="v3-roomb v3-section" aria-labelledby="v3-room-title">
      <div className="v3-page v3-roomb__page">
        <div className="v3-roomb__main">
          <RoomSubnav />
          {/* Header: breadcrumbs, photos, overview */}
          <div className="v3-roomb__block v3-roomb__header">
            <nav className="v3-breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li>
                  <a href="/v3/home-b">Home</a>
                </li>
                <li>
                  <a href="/v3/home-b/locations/macquarie-park">{PROPERTY.place}</a>
                </li>
                <li>
                  <a href="/v3/home-b/locations/macquarie-park#rooms">Rooms</a>
                </li>
                <li aria-current="page">{room.name}</li>
              </ol>
            </nav>

            <div className="v3-roomb__gallery" id="room-gallery">
              {photos.slice(0, 5).map((p, i) => (
                <button
                  key={i}
                  type="button"
                  className={`v3-roomb__photo${i === 0 ? ' is-main' : ''}`}
                  aria-label={`Open photo ${i + 1} of ${photos.length}`}
                  onClick={() => setViewer({ kind: 'photos', start: i })}
                >
                  <img src={p.src} alt="" loading={i ? 'lazy' : undefined} />
                  {i === 4 && (
                    <span className="v3-roomb__seeall">
                      <Icon name="seeAll" />
                      See all
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div className="v3-roomb__overview" id="room-overview">
              <p className="type-eyebrow v3-roomb__eyebrow">Overview</p>
              <div className="v3-roomb__actions">
                <button type="button" className="v3-roomb__action" onClick={toPlan}>
                  <Icon name="floorplan" />
                  Floor plan
                </button>
                <button type="button" className="v3-roomb__action" onClick={() => setViewer({ kind: 'tour' })}>
                  <Icon name="tour360" />
                  Virtual tour
                </button>
                <button type="button" className="v3-roomb__action" onClick={share}>
                  <Icon name="share" />
                  {copied ? 'Link copied' : 'Share'}
                </button>
              </div>
            </div>

            <div className="v3-roomb__intro">
              <h1 id="v3-room-title" className="type-h3 type-serif v3-roomb__title">
                {room.name}
              </h1>
              <p className="type-body-lg v3-roomb__subtitle">{detail.subtitle}</p>
              <p className="v3-roomb__size">
                <Icon name="floorplan" size={20} />
                {room.size.replace('sqm', 'SQM.')}
              </p>
            </div>

            <p className="type-body">{detail.description}</p>
            <p className="v3-roomb__disclaimer">
              Disclaimer: Images, videos, and virtual tours are for reference only. Actual room sizes, layouts, and furnishings may vary.
            </p>
          </div>

          {/* What's included */}
          <div className="v3-roomb__block" id="room-included">
            <h2 className="type-eyebrow v3-roomb__eyebrow">What’s included</h2>
            <div className="v3-roomb__included">
              <div className="v3-roomb__group">
                <h3 className="type-h5 type-serif">Key features</h3>
                <p className="type-body">{detail.keyFeatures}</p>
              </div>

              {views.length > 0 && (
                <div className="v3-roomb__group">
                  <h3 className="type-h5 type-serif">Room View</h3>
                  <ul className="v3-roomb__views">
                    {views.map((v) => (
                      <li key={v} className="v3-roomb__view">
                        <img src={VIEWS[v].image} alt="" loading="lazy" />
                        <h4 className="type-serif v3-roomb__view-title">{VIEWS[v].title}</h4>
                        <p className="type-body">{VIEWS[v].description}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="v3-roomb__group">
                <h3 className="type-h5 type-serif">Amenities</h3>
                {AMENITIES.map((g) => (
                  <div key={g.title} className="v3-roomb__amenities">
                    <h4 className="type-body-lg v3-roomb__amenities-title">{g.title}</h4>
                    <ul className="v3-roomb__pills">
                      {g.items.map((a) => (
                        <li key={a.label} className="v3-roomb__pill">
                          <Icon name={a.icon} />
                          {a.label}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Floor plan */}
          <div className="v3-roomb__block" id="room-floorplan">
            <h2 className="type-eyebrow v3-roomb__eyebrow">Floor plan</h2>
            <div className="v3-roomb__stack">
              <div className="v3-roomb__plan">
                <img src={plan} alt={`Floor plan of the ${room.name}`} loading="lazy" />
                <button
                  type="button"
                  className="v3-roomb__expand"
                  aria-label="Enlarge the floor plan"
                  onClick={() => setViewer({ kind: 'plan' })}
                >
                  <Icon name="expand" size={24} />
                </button>
              </div>
              <div className="v3-roomb__plan-meta">
                <p className="v3-roomb__size">
                  <Icon name="floorplan" size={20} />
                  {room.size.replace('sqm', 'SQM.')} room
                </p>
                <a className="v3-roomb__action" href={room.floorPlan} download={`${room.id}-floor-plan.png`}>
                  <Icon name="download" />
                  Download floorplan
                </a>
              </div>
              <p className="type-body">
                Layout shows the sleeping zone, study station, storage and ensuite. Furniture positions are indicative; some rooms mirror
                the plan depending on level and aspect.
              </p>
            </div>
          </div>

          <RoomLocation />
          <RoomFaqs />
        </div>

        <BookingCard room={room} />
      </div>

      {viewer?.kind === 'photos' && (
        <Lightbox images={photos} start={viewer.start} label={`${room.name} photos`} onClose={() => setViewer(null)} />
      )}
      {/* The room's own 360 tour (or the first, for a room without one) */}
      {viewer?.kind === 'tour' && <TourModal start={tourForRoom(room.id)?.id} onClose={() => setViewer(null)} />}
      {viewer?.kind === 'plan' && (
        <PlanModal
          src={plan}
          alt={`Floor plan of the ${room.name}`}
          download={room.floorPlan}
          downloadName={`${room.id}-floor-plan.png`}
          onClose={() => setViewer(null)}
        />
      )}
    </section>
  );
}
