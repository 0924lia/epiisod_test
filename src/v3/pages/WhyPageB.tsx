import { useEffect } from 'react';
import Footer from '../components/Footer';
import Nav from '../components/Nav';
import Comfort from '../components/why-b/Comfort';
import Effortless from '../components/why-b/Effortless';
import Stories from '../components/why-b/Stories';
import StoryCard from '../components/why-b/StoryCard';
import Wellness from '../components/why-b/Wellness';
import WhyHeroB from '../components/why-b/WhyHeroB';
import '../components/why-b/WhyB.css';

/**
 * Why EPIISOD, version B (Figma EPIISOD 2.0: epiisod-life@epiisod-why, 188:9860), to go
 * with the homepage at /v3/home-b. The pillars hero, then one section per pillar
 * (Wellness, Effortless living, Comfort-led design), resident stories, the "write your
 * story" card and the E-mark footer. The nav is the light bar from the top.
 */
export default function WhyPageB() {
  useEffect(() => {
    document.title = 'Why EPIISOD | EPIISOD';
  }, []);

  return (
    <>
      <Nav />
      <main className="v3-whyb">
        <WhyHeroB />
        <Wellness />
        <Effortless />
        <Comfort />
        <Stories />
        <StoryCard />
        <Footer variant="mark" />
      </main>
    </>
  );
}
