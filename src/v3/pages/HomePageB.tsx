import { useRef, useState } from 'react';
import BrandFilm from '../components/BrandFilm';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import LifeShowcase from '../components/LifeShowcase';
import Locations from '../components/Locations';
import Nav from '../components/Nav';
import Statements from '../components/Statements';
import Subscribe from '../components/Subscribe';
import { EMPTY_SEARCH } from '../components/searchFields';

/**
 * Homepage, version B (Figma EPIISOD 2.0: global-homepage, 148:9913), to compare with the
 * current one at /v3. Serif headings throughout: the jumping-students hero, photo-card
 * locations, the film as an inset card, Life at EPIISOD with floating photos and the
 * Wellness / Effortless living / Comfort-led design rows, partners, the light subscribe,
 * the closing statement with the gold token, and the footer with the E mark.
 */
export default function HomePageB() {
  const heroRef = useRef<HTMLElement>(null);
  const [search, setSearch] = useState(EMPTY_SEARCH);

  return (
    <>
      <Nav heroRef={heroRef} />
      <main className="v3-home">
        <Hero ref={heroRef} variant="serif" search={search} onSearchChange={setSearch} action="/v3/home-b/find-a-room" />
        {/* One paper background behind both (Figma: the "sections" frame), so the texture runs
            on continuously rather than restarting at the film */}
        <div className="v3-paper v3-home__paper">
          <Locations variant="contained" />
          <BrandFilm grow />
        </div>
        <LifeShowcase />
        <Subscribe variant="light" />
        <Statements />
        <Footer variant="mark" />
      </main>
    </>
  );
}
