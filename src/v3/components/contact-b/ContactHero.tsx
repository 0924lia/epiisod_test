import ContactForm from './ContactForm';
import './Contact.css';

/**
 * Figma: Contact us, Hero (243:36437). "Get in touch" and its line, centred over the
 * contact form, on sand with the grain and a soft leaf shadow falling into the bottom right.
 */
export default function ContactHero() {
  return (
    <section className="v3-contact-hero" aria-labelledby="v3-contact-title">
      <div className="v3-contact-hero__leaf" aria-hidden />
      <div className="v3-page v3-contact-hero__inner">
        <div className="v3-contact-hero__text">
          <p className="type-eyebrow">Contact us</p>
          <h1 id="v3-contact-title" className="type-h1 type-serif">
            Get in <em className="v3-accent">touch</em>
          </h1>
          <p className="type-body-lg">
            Every chapter begins with a conversation. Whether you have a question or simply want to learn more, we’re here.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
