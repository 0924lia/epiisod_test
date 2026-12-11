import { useEffect } from 'react';
import Footer from '../components/Footer';
import Nav from '../components/Nav';
import Subscribe from '../components/Subscribe';
import Offers from '../components/promotions-b/Offers';
import PromotionsHero from '../components/promotions-b/PromotionsHero';
import StoryCard from '../components/why-b/StoryCard';
import '../components/why-b/WhyB.css';

/**
 * Promotions, version B (Figma EPIISOD 2.0: 230:16920), to go with the homepage at
 * /v3/home-b. The hero, the offers, the "write your story" card, the subscribe form and
 * the E-mark footer.
 */
export default function PromotionsPageB() {
  useEffect(() => {
    document.title = 'Promotions | EPIISOD';
  }, []);

  return (
    <>
      <Nav />
      <main className="v3-promob">
        <PromotionsHero />
        <Offers />
        <StoryCard />
        <Subscribe variant="light" />
        <Footer variant="mark" />
      </main>
    </>
  );
}
