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
import { PropertyVariant } from '../components/property/variant';
import '../components/property/PropertyB.css';
import { scrollToY } from '../../lib/smoothScroll';

/**
 * The property page, version B (Figma EPIISOD 2.0: epiisod-locations-macquarie-park,
 * 230:19106), to go with /v3/home-b. The same sections as /v3/locations/macquarie-park
 * with serif headings, labelled view controls, lighter promotion cards and the E-mark footer.
 */
export default function PropertyPageB() {
  const heroRef = useRef<HTMLElement>(null);
  const [navMode, setNavMode] = useState<NavMode>('hero');

  useEffect(() => {
    document.title = `${PROPERTY.brand} ${PROPERTY.place} | EPIISOD`;
  }, []);

  // Arriving with a #section (e.g. Rooms in a room page's breadcrumbs): go to it once the page
  // has laid out (the browser's own jump happens before React has drawn the section)
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const go = () => {
      const el = document.getElementById(id);
      if (el) scrollToY(el.getBoundingClientRect().top + window.scrollY, { immediate: true });
    };
    // Once laid out, and again a moment later, after the smooth scrolling has started (it
    // otherwise sets the page back to its own starting point)
    let timer = 0;
    const run = () => {
      go();
      timer = window.setTimeout(go, 400);
    };
    if (document.readyState === 'complete') requestAnimationFrame(run);
    else window.addEventListener('load', run, { once: true });
    return () => {
      window.removeEventListener('load', run);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <PropertyVariant.Provider value="b">
      <Nav heroRef={heroRef} onModeChange={setNavMode} />
      <main className="v3-property v3-propertyb">
        <PropertyHero ref={heroRef} navMode={navMode} />
        <Amenities />
        <Rooms />
        <Location />
        <Promotions />
        <Faqs />
        <Waitlist />
        <Footer variant="mark" />
      </main>
    </PropertyVariant.Provider>
  );
}
