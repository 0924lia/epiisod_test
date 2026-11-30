import running from '../assets/home/subscribe-running.jpg';
import SectionHeading from './SectionHeading';
import './Subscribe.css';

/**
 * Figma: subscribe (34:12819). The photo stays fixed while the page scrolls past (the
 * section only uncovers it), under a 40% glass-dark overlay.
 */
export default function Subscribe() {
  return (
    <section className="v3-subscribe v3-section" aria-labelledby="v3-subscribe-title">
      <div className="v3-subscribe__bg" aria-hidden>
        <img src={running} alt="" />
      </div>

      <div className="v3-page v3-subscribe__page">
        <SectionHeading
          align="center"
          surface="dark"
          eyebrow="Life @ epiisod"
          headline={
            <span id="v3-subscribe-title">
              Stay <em className="v3-subscribe__accent">connected</em> to the story
            </span>
          }
          description="Get resident stories, events and early access to new properties and offers, straight to your inbox. No spam, unsubscribe anytime."
        />

        {/* TODO: send to the mailing list once there's an endpoint; does nothing yet */}
        <form className="v3-subscribe__form" onSubmit={(e) => e.preventDefault()}>
          <label className="visually-hidden" htmlFor="v3-sub-name">
            Your name
          </label>
          <input id="v3-sub-name" className="v3-input" name="name" placeholder="Your name" autoComplete="name" />
          <label className="visually-hidden" htmlFor="v3-sub-email">
            Your email address
          </label>
          <input
            id="v3-sub-email"
            className="v3-input"
            name="email"
            type="email"
            placeholder="Your email address"
            autoComplete="email"
          />
          <button type="submit" className="btn btn--primary v3-subscribe__submit">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
