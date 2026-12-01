import { useEffect, useRef, useState } from 'react';
import Footer from '../components/Footer';
import Nav, { type NavMode } from '../components/Nav';
import Amenities from '../components/property/Amenities';
import Faqs from '../components/property/Faqs';
import Location from '../components/property/Location';
import Promotions from '../components/property/Promotions';
import PropertyHero from '../components/property/PropertyHero';
import Rooms from '../components/property/Rooms';
import Waitlist from '../components/property/Waitlist';
import { PROPERTY } from '../components/property/propertyData';

/**
 * Figma: EPIISOD 2.0, epiisod-locations-macquarie-park (70:7580). The property's page: the
 * hero with its section navigation (which pins to the top on scroll, 79:9255), amenities
 * (photos or the 3D facade), rooms (grid or list), the neighbourhood map, promotions,
 * FAQs, the waitlist and the footer.
 */
export default function PropertyPage() {
  const heroRef = useRef<HTMLElement>(null);
  const [navMode, setNavMode] = useState<NavMode>('hero');

  useEffect(() => {
    document.title = `${PROPERTY.brand} ${PROPERTY.place} | EPIISOD`;
  }, []);

  return (
    <>
      <Nav heroRef={heroRef} onModeChange={setNavMode} />
      <main className="v3-property">
        <PropertyHero ref={heroRef} navMode={navMode} />
        <Amenities />
        <Rooms />
        <Location />
        <Promotions />
        <Faqs />
        <Waitlist />
        <Footer />
      </main>
    </>
  );
}
