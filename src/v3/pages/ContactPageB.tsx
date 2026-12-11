import { useEffect } from 'react';
import Footer from '../components/Footer';
import Nav from '../components/Nav';
import ContactFaqs from '../components/contact-b/ContactFaqs';
import ContactHero from '../components/contact-b/ContactHero';
import '../components/why-b/WhyB.css';

/**
 * Contact us, version B (Figma EPIISOD 2.0: epiisod-contact-us, 243:35999), to go with the
 * homepage at /v3/home-b. The hero with the contact form, the FAQs and the E-mark footer.
 */
export default function ContactPageB() {
  useEffect(() => {
    document.title = 'Contact Us | EPIISOD';
  }, []);

  return (
    <>
      <Nav />
      <main className="v3-contactb">
        <ContactHero />
        <ContactFaqs />
        <Footer variant="mark" />
      </main>
    </>
  );
}
