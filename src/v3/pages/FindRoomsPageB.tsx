import { useEffect, useRef } from 'react';
import Footer from '../components/Footer';
import Nav from '../components/Nav';
import FindRooms from '../components/findrooms-b/FindRooms';
import { PropertyVariant } from '../components/property/variant';
import '../components/property/PropertyB.css';

/**
 * Find a room, version B (Figma EPIISOD 2.0: epiisod-find-rooms, 252:22419), to go with the
 * homepage at /v3/home-b: where its search and the BOOK A ROOM buttons land. The hero with
 * the room search, every room as cards with pagination, and the E-mark footer.
 */
export default function FindRoomsPageB() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = 'Find a room | EPIISOD';
  }, []);

  return (
    <PropertyVariant.Provider value="b">
      <Nav heroRef={heroRef} />
      <main className="v3-propertyb v3-findrooms-page">
        <FindRooms ref={heroRef} />
        <Footer variant="mark" />
      </main>
    </PropertyVariant.Provider>
  );
}
