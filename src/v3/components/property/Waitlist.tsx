import lounge from '../../assets/property/waitlist.jpg';
import Icon from '../Icon';
import SignUpForm from '../SignUpForm';
import { PROPERTY, ROOMS } from './propertyData';
import '../Subscribe.css';
import './Waitlist.css';
import { useVersionB } from './variant';

/**
 * Figma: Join the waitlist (77:10912; sent 90:8300). "All rooms booked? Join our waitlist"
 * over the lounge photo under a 64% black overlay, like the hero (the bright lounge needs
 * more than Subscribe's 40%), with name, email, preferred room and SUBMIT. Once sent, a
 * thank-you with RETURN. Same fixed-photo window as the homepage's Subscribe, so it
 * shares its styles.
 */
export default function Waitlist() {
  const b = useVersionB();
  return (
    <section id="waitlist" className="v3-subscribe v3-waitlist v3-section" aria-labelledby="v3-waitlist-title">
      <div className="v3-subscribe__bg" aria-hidden>
        <img src={lounge} alt="" />
      </div>

      <div className="v3-page v3-subscribe__page">
        {/* Figma: 79:9229, a 2 × 2 grid: name, email / preferred room, SUBMIT */}
        <SignUpForm
          serif={b}
          titleId="v3-waitlist-title"
          formClassName="v3-waitlist__form"
          eyebrow="Join the waitlist"
          headline={
            <>
              All rooms <em className="v3-accent--highlight">booked</em>? Join our waitlist
            </>
          }
          description="When a room that suits your preferences becomes available, we’ll reach out."
          thanks={`You’re on the waitlist for ${PROPERTY.brand} ${PROPERTY.place}. We’ll email you as soon as a room that suits you opens up.`}
        >
          <label className="visually-hidden" htmlFor="v3-wait-name">
            Your name
          </label>
          <input id="v3-wait-name" className="v3-input" name="name" placeholder="Your name" autoComplete="name" required />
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
            required
          />
          <label className="visually-hidden" htmlFor="v3-wait-room">
            Preferred room
          </label>
          <span className="v3-waitlist__select">
            <select id="v3-wait-room" className="v3-input" name="room" defaultValue="">
              <option value="" disabled>
                Preferred room
              </option>
              {ROOMS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
            <Icon name="caretDown" size={20} />
          </span>
          <button type="submit" className="btn btn--primary v3-subscribe__submit">
            Submit
          </button>
        </SignUpForm>
      </div>
    </section>
  );
}
