import running from '../assets/home/subscribe-running.jpg';
import SignUpForm from './SignUpForm';
import './Subscribe.css';

/**
 * Figma: subscribe (34:12819). The photo stays fixed while the page scrolls past (the
 * section only uncovers it), under a 40% glass-dark overlay. Once sent, the form gives
 * way to a thank-you with RETURN (90:8300).
 */
export default function Subscribe() {
  return (
    <section className="v3-subscribe v3-section" aria-labelledby="v3-subscribe-title">
      <div className="v3-subscribe__bg" aria-hidden>
        <img src={running} alt="" />
      </div>

      <div className="v3-page v3-subscribe__page">
        <SignUpForm
          titleId="v3-subscribe-title"
          eyebrow="Life @ epiisod"
          headline={
            <>
              Stay <em className="v3-subscribe__accent">connected</em> to the story
            </>
          }
          description="Get resident stories, events and early access to new properties and offers, straight to your inbox. No spam, unsubscribe anytime."
          thanks="You’re on the list. Look out for resident stories, events and early offers in your inbox."
        >
          <label className="visually-hidden" htmlFor="v3-sub-name">
            Your name
          </label>
          <input id="v3-sub-name" className="v3-input" name="name" placeholder="Your name" autoComplete="name" required />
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
            required
          />
          <button type="submit" className="btn btn--primary v3-subscribe__submit">
            Subscribe
          </button>
        </SignUpForm>
      </div>
    </section>
  );
}
