import { useEffect } from 'react';
import Footer from '../components/Footer';
import Nav from '../components/Nav';
import AboutHero from '../components/about-b/AboutHero';
import BuiltOnExperience from '../components/about-b/BuiltOnExperience';
import LifeReels from '../components/about-b/LifeReels';
import StudentLife from '../components/about-b/StudentLife';
import StoryCard from '../components/why-b/StoryCard';
import '../components/why-b/WhyB.css';

/**
 * About, version B (Figma EPIISOD 2.0: epiisod-life@epiisod-about, 220:11835), to go with
 * the homepage at /v3/home-b. The hero, our story (four photo cards), "Built on
 * experience", the #LifeAtEPIISOD reels, the "write your story" card and the E-mark footer.
 */
export default function AboutPageB() {
  useEffect(() => {
    document.title = 'About Us | EPIISOD';
  }, []);

  return (
    <>
      <Nav />
      <main className="v3-aboutb">
        <AboutHero />
        <StudentLife />
        <BuiltOnExperience />
        <LifeReels />
        <StoryCard />
        <Footer variant="mark" />
      </main>
    </>
  );
}
