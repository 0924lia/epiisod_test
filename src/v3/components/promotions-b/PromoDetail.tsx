import { useEffect, useMemo, useRef, useState } from 'react';
import { scrollToY } from '../../../lib/smoothScroll';
import FillImg from '../why-b/FillImg';
import { type Offer } from './offerData';
import { PROMO_CONTENT, type PromoBlock } from './promoContent';
import '../blog-b/Blog.css';
import './Promotions.css';

/**
 * Figma: epiisod-life@epiisod-promotions-details (238:9590). The hero on sand with the grain
 * (breadcrumbs, the offer, its line and BOOK A ROOM beside its photo), then the details in
 * a 792 column on white beside PROMO CONTENTS and BOOK A ROOM, kept in view as it scrolls
 * (the blog post's contents: the bar fills as you read, the part you're in in green italic).
 */
export default function PromoDetail({ offer }: { offer: Offer }) {
  const content = PROMO_CONTENT[offer.title];
  const sections = useMemo(() => content?.sections ?? [], [content]);
  const mainRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState(0);

  // Where you are: the last part whose title has passed the top third of the window, and how
  // far through the details you've read
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const main = mainRef.current;
      if (!main) return;
      const line = window.innerHeight / 3;
      let at = 0;
      sections.forEach((_, i) => {
        const h = document.getElementById(`v3-promo-part-${i}`);
        if (h && h.getBoundingClientRect().top <= line) at = i;
      });
      setCurrent(at);
      const r = main.getBoundingClientRect();
      trackRef.current?.style.setProperty('--read', String(Math.min(1, Math.max(0, (line - r.top) / r.height))));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sections]);

  const jumpTo = (i: number) => {
    const h = document.getElementById(`v3-promo-part-${i}`);
    if (h) scrollToY(h.getBoundingClientRect().top + window.scrollY - 120);
  };

  return (
    <>
      <section className="v3-promo-hero v3-promodetail-hero" aria-labelledby="v3-promo-title">
        <div className="v3-page v3-promodetail-hero__inner">
          <div className="v3-promodetail-hero__text">
            <nav className="v3-breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li>
                  <a href="/v3/home-b">Home</a>
                </li>
                <li>
                  <a href="/v3/home-b/promotions">Promotions</a>
                </li>
                <li aria-current="page">Promo details</li>
              </ol>
            </nav>
            <div className="v3-promodetail-hero__copy">
              <h1 id="v3-promo-title" className="type-h3 type-serif">
                {offer.title}
              </h1>
              <p className="type-body-lg">{content?.lead ?? offer.description}</p>
            </div>
            <a className="btn btn--primary" href="/v3/home-b/locations/macquarie-park#rooms">
              Book a room
            </a>
          </div>
          <div className="v3-promodetail-hero__photo">
            <FillImg src={offer.featuredImage ?? offer.image} position={offer.featuredImage ? undefined : offer.position} />
          </div>
        </div>
      </section>

      <section className="v3-promodetail v3-section" aria-label="Offer details">
        <div className="v3-page v3-promodetail__page">
          <div className="v3-promodetail__main" ref={mainRef}>
            {sections.map((s, i) => (
              <div key={s.title} className="v3-promodetail__part">
                <h2 id={`v3-promo-part-${i}`} className="type-h4 type-serif">
                  {s.title}
                </h2>
                <div className="type-body v3-promodetail__body">
                  {s.blocks.map((b, j) => (
                    <Block key={j} block={b} />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <aside className="v3-promodetail__aside" aria-label="About this offer">
            <nav className="v3-article__contents" aria-labelledby="v3-promo-contents">
              <p id="v3-promo-contents" className="type-nav v3-article__label">
                Promo contents
              </p>
              <div className="v3-article__toc">
                <span className="v3-article__track" ref={trackRef} aria-hidden />
                <ol>
                  {sections.map((s, i) => (
                    <li key={s.title}>
                      <button
                        type="button"
                        className={`v3-article__toc-item${i === current ? ' is-current' : ''}`}
                        aria-current={i === current ? 'location' : undefined}
                        onClick={() => jumpTo(i)}
                      >
                        {s.title}
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>
            <a className="btn btn--primary v3-promodetail__book" href="/v3/home-b/locations/macquarie-park#rooms">
              Book a room
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}

/** A paragraph or a list of an offer's details */
function Block({ block }: { block: PromoBlock }) {
  if ('p' in block) return <p>{block.p}</p>;
  const items = 'ul' in block ? block.ul : block.ol;
  const List = 'ul' in block ? 'ul' : 'ol';
  return (
    <List>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </List>
  );
}
