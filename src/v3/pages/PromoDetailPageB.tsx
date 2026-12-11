import { useEffect } from 'react';
import Footer from '../components/Footer';
import Nav from '../components/Nav';
import Subscribe from '../components/Subscribe';
import PromoDetail from '../components/promotions-b/PromoDetail';
import { findOffer } from '../components/promotions-b/offerData';

/**
 * A promotion, version B (Figma EPIISOD 2.0: epiisod-life@epiisod-promotions-details,
 * 238:9590), at /v3/home-b/promotions/<offer>. The offer, its details, the subscribe form
 * and the E-mark footer.
 */
export default function PromoDetailPageB() {
  const slug = window.location.pathname.replace(/\/+$/, '').split('/').pop() ?? '';
  const offer = findOffer(slug);

  useEffect(() => {
    document.title = `${offer ? offer.title : 'Offer not found'} | EPIISOD Promotions`;
  }, [offer]);

  return (
    <>
      <Nav />
      <main className="v3-promob">
        {offer ? (
          <PromoDetail key={slug} offer={offer} />
        ) : (
          <section className="v3-section v3-promodetail-missing">
            <div className="v3-page">
              <h1 className="type-h3 type-serif">We couldn’t find that offer.</h1>
              <a className="btn btn--primary" href="/v3/home-b/promotions">
                See all promotions
              </a>
            </div>
          </section>
        )}
        <Subscribe variant="light" />
        <Footer variant="mark" />
      </main>
    </>
  );
}
