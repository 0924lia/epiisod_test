import { useEffect } from 'react';
import Experience from '../components/Experience';
import Footer from '../components/Footer';
import Nav from '../components/Nav';
import StoryBanner from '../components/StoryBanner';
import Testimonials from '../components/Testimonials';
import WhyHero from '../components/WhyHero';

/**
 * v3 Why EPIISOD (Figma EPIISOD 2.0: epiisod-life@epiisod-why, 63:8315): the pillars
 * hero, the experience carousel, resident stories, the "write your story" banner and the
 * footer. The nav is the light bar from the top (no photo hero here).
 */
export default function WhyPage() {
  useEffect(() => {
    document.title = 'Why EPIISOD | EPIISOD';
  }, []);

  return (
    <>
      <Nav />
      <main className="v3-why">
        <WhyHero />
        <Experience />
        <Testimonials />
        <StoryBanner />
        <Footer />
      </main>
    </>
  );
}
