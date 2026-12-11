import { useEffect } from 'react';
import Footer from '../components/Footer';
import Nav from '../components/Nav';
import { PROPERTY } from '../components/property/propertyData';
import { PropertyVariant } from '../components/property/variant';
import RoomDetail from '../components/room-b/RoomDetail';
import { findRoom } from '../components/room-b/roomDetails';
import '../components/property/PropertyB.css';

/**
 * A room at EPIISOD Macquarie Park, version B (Figma EPIISOD 2.0:
 * epiisod-life@epiisod-property-detail, 231:20917), at
 * /v3/home-b/locations/macquarie-park/rooms/<room>. The room beside its booking card,
 * its FAQs (in the room column) and the simple one-line footer.
 */
export default function RoomPageB() {
  const id = window.location.pathname.replace(/\/+$/, '').split('/').pop() ?? '';
  const room = findRoom(id);

  useEffect(() => {
    document.title = `${room ? room.name : 'Room not found'} | ${PROPERTY.brand} ${PROPERTY.place}`;
  }, [room]);

  return (
    <PropertyVariant.Provider value="b">
      <Nav />
      <main className="v3-property v3-propertyb v3-roomb-page">
        {room ? (
          <RoomDetail key={room.id} room={room} />
        ) : (
          <section className="v3-section">
            <div className="v3-page v3-roomb__missing">
              <h1 className="type-h3 type-serif">We couldn’t find that room.</h1>
              <a className="btn btn--primary" href="/v3/home-b/locations/macquarie-park#rooms">
                See all rooms
              </a>
            </div>
          </section>
        )}
        <Footer variant="simple" />
      </main>
    </PropertyVariant.Provider>
  );
}
