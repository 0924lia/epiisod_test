import Icon from '../Icon';
import SectionHeading from '../SectionHeading';
import FillImg from '../why-b/FillImg';
import { KIND, OFFERS, offerHref } from './offerData';
import './Promotions.css';

/**
 * Figma: Promotions (version B), the offers (230:17517). "Book early, stay smart, save
 * more!" over the offers, three to a row: a photo tagged with the kind of offer, the
 * offer, its details and LEARN MORE.
 */
export default function Offers() {
  return (
    <section className="v3-offers v3-section" aria-labelledby="v3-offers-title">
      <div className="v3-page v3-offers__page">
        <SectionHeading
          serif
          align="center"
          headline={
            <span id="v3-offers-title">
              Book early, stay smart, <em>save more</em>!
            </span>
          }
        />
        <ul className="v3-offers__grid">
          {OFFERS.map((o) => {
            const kind = KIND[o.kind];
            return (
              <li key={o.title} className="v3-offer">
                {/* The photo opens the offer too (LEARN MORE is the link for keyboards and screen readers) */}
                <a className="v3-offer__image" href={offerHref(o)} tabIndex={-1} aria-hidden>
                  <FillImg src={o.image} position={o.position} />
                  <span className={`pill v3-offer__tag is-${kind.tone}`}>
                    <Icon name={kind.icon} size={16} />
                    {kind.label.toUpperCase()}
                  </span>
                </a>
                <div className="v3-offer__body">
                  <div className="v3-offer__text">
                    <h3 className="type-serif v3-offer__title">{o.title}</h3>
                    <p className="type-body v3-offer__description">{o.description}</p>
                  </div>
                  <a className="v3-offer__more" href={offerHref(o)}>
                    Learn more
                    <span className="visually-hidden">: {o.title}</span>
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
