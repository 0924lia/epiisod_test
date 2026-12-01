import lounge from '../../assets/property/waitlist.jpg';
import SectionHeading from '../SectionHeading';
import '../Subscribe.css';
import './Waitlist.css';

/**
 * Figma: Join the waitlist (77:10912). "All rooms booked? Join our waitlist" over the
 * lounge photo under a 64% black overlay, like the hero (the bright lounge needs more
 * than Subscribe's 40%), with name, email and SUBMIT. Same fixed-photo window as the
 * homepage's Subscribe, so it shares its styles.
 */
export default function Waitlist() {
  return (
    <section id="waitlist" className="v3-subscribe v3-waitlist v3-section" aria-labelledby="v3-waitlist-title">
      <div className="v3-subscribe__bg" aria-hidden>
        <img src={lounge} alt="" />
      </div>

      <div className="v3-page v3-subscribe__page">
        <SectionHeading
          align="center"
          surface="dark"
          eyebrow="Join the waitlist"
          headline={
            <span id="v3-waitlist-title">
              All rooms <em className="v3-accent--highlight">booked</em>? Join our waitlist
            </span>
          }
          description="When a room that suits your preferences becomes available, we’ll reach out."
        />

        {/* TODO: send to the waitlist once there's an endpoint; does nothing yet */}
        <form className="v3-subscribe__form" onSubmit={(e) => e.preventDefault()}>
          <label className="visually-hidden" htmlFor="v3-wait-name">
            Your name
          </label>
          <input id="v3-wait-name" className="v3-input" name="name" placeholder="Your name" autoComplete="name" />
          <label className="visually-hidden" htmlFor="v3-wait-email">
            Your email address
          </label>
          <input
            id="v3-wait-email"
            className="v3-input"
            name="email"
            type="email"
            placeholder="Your email address"
            autoComplete="email"
          />
          <button type="submit" className="btn btn--primary v3-subscribe__submit">
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}
