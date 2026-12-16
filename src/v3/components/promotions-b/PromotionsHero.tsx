import hero from '../../assets/promotions-b/hero.jpg';
import Icon from '../Icon';
import FillImg from '../why-b/FillImg';
import { KIND, featuredOffer, offerHref } from './offerData';
import './Promotions.css';

/**
 * Figma: Promotions (version B), Hero. With a featured offer (230:19032): "Exclusive
 * deals" over the offer, its title, details, LEARN MORE and BOOK A ROOM beside its photo
 * and a badge naming the kind of offer. Without one (230:17497): the intro beside a photo.
 * Both on sand with the grain.
 */
export default function PromotionsHero() {
  const offer = featuredOffer();

  if (!offer) {
    return (
      <section className="v3-promo-hero" aria-labelledby="v3-promo-hero-title">
        <div className="v3-page v3-promo-hero__inner">
          <div className="v3-promo-hero__text">
            <p className="type-eyebrow">Promotions</p>
            <h1 id="v3-promo-hero-title" className="type-h1 type-serif">
              Exclusive <em className="v3-accent">deals</em>
            </h1>
            <p className="type-body-lg">Don’t miss out on these limited-time deals designed to give you more value for your stay.</p>
          </div>
          <div className="v3-promo-hero__photo">
            <img src={hero} alt="" />
          </div>
        </div>
      </section>
    );
  }

  const kind = KIND[offer.kind];
  return (
    <section className="v3-promo-hero is-featured" aria-labelledby="v3-promo-hero-title">
      <div className="v3-page v3-promo-hero__stack">
        <h1 id="v3-promo-hero-title" className="type-h1 type-serif v3-promo-hero__title">
          Exclusive <em className="v3-accent">deals</em>
        </h1>
        <div className="v3-promo-featured">
          <div className="v3-promo-featured__text">
            <div className="v3-promo-featured__copy">
              <h2 className="type-h3 type-serif">{offer.title}</h2>
              <p className="type-body-lg v3-promo-featured__description">{offer.description}</p>
            </div>
            <div className="v3-promo-featured__actions">
              <a className="btn btn--secondary" href={offerHref(offer)}>
                Learn more
              </a>
              <a className="btn btn--primary" href="/v3/home-b/find-a-room">
                Book a room
              </a>
            </div>
          </div>
          <div className="v3-promo-featured__photo">
            <div className="v3-promo-featured__image">
              <FillImg src={offer.featuredImage ?? offer.image} position={offer.featuredImage ? undefined : offer.position} />
            </div>
            <p className="v3-promo-featured__badge">
              <Icon name={kind.icon} size={24} />
              {kind.label}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
