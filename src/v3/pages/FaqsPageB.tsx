import { useEffect } from 'react';
import Footer from '../components/Footer';
import Nav from '../components/Nav';
import Subscribe from '../components/Subscribe';
import FaqsHero from '../components/faqs-b/FaqsHero';
import StoryCard from '../components/why-b/StoryCard';
import '../components/why-b/WhyB.css';

/**
 * FAQs, version B (Figma EPIISOD 2.0: epiisod-FAQs, 250:11731), to go with the homepage at
 * /v3/home-b. The questions by category, "Write your story with EPIISOD", the light
 * sign-up and the E-mark footer.
 */
export default function FaqsPageB() {
  useEffect(() => {
    document.title = 'FAQs | EPIISOD';
  }, []);

  return (
    <>
      <Nav />
      <main className="v3-faqsb-page">
        <FaqsHero />
        <StoryCard />
        <Subscribe variant="light" />
        <Footer variant="mark" />
      </main>
    </>
  );
}
