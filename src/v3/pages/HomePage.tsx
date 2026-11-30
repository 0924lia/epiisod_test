import { useRef, useState } from 'react';
import BrandFilm from '../components/BrandFilm';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import Lifestyle from '../components/Lifestyle';
import Locations from '../components/Locations';
import Nav from '../components/Nav';
import Subscribe from '../components/Subscribe';
import { EMPTY_SEARCH } from '../components/searchFields';

/**
 * v3 homepage (Figma EPIISOD 2.0: epiisod-global-homepage, 21:7129): hero with the room
 * search, locations, the brand film, Life @ EPIISOD with partners, subscribe and footer.
 * Navigation links aren't wired yet; the sub-page designs come next. (The sticky booking
 * bar and chat launcher are built in components/ but switched off for now.)
 */
export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const [search, setSearch] = useState(EMPTY_SEARCH);

  return (
    <>
      <Nav heroRef={heroRef} />
      <main className="v3-home">
        <Hero ref={heroRef} search={search} onSearchChange={setSearch} />
        <Locations />
        <BrandFilm />
        <Lifestyle />
        <Subscribe />
        <Footer />
      </main>
    </>
  );
}
