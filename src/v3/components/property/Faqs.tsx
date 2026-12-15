import { useState } from 'react';
import Icon from '../Icon';
import SectionHeading from '../SectionHeading';
import { FAQS } from './faqContent';
import { PROPERTY } from './propertyData';
import './Faqs.css';
import { useVersionB } from './variant';

/**
 * Figma: FAQs (77:10601). The heading with CONTACT US and VIEW ALL FAQS beside a column of
 * Accordion items (Design System: Accordion item): each question opens to its answer,
 * independently of the others.
 */
export default function Faqs() {
  const b = useVersionB();
  const [open, setOpen] = useState<Set<number>>(new Set());
  const toggle = (i: number) =>
    setOpen((o) => {
      const next = new Set(o);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <section id="faqs" className="v3-faqs v3-section" aria-labelledby="v3-faqs-title">
      <div className="v3-page v3-faqs__page">
        <SectionHeading
          serif={b}
          className="v3-faqs__heading"
          eyebrow="FAQs"
          headline={
            <span id="v3-faqs-title">
              Got questions about{' '}
              {b ? (
                <span className="v3-faqs__accent">
                  <span className="v3-faqs__brand">{PROPERTY.brand}</span> <em>{PROPERTY.place}?</em>
                </span>
              ) : (
                <span className="v3-faqs__accent">
                  <em>
                    {PROPERTY.brand} {PROPERTY.place}
                  </em>
                  ?
                </span>
              )}
            </span>
          }
          description="General things you need to know before you move in."
          actions={
            <>
              {b ? (
                <a className="btn btn--primary" href="/v3/home-b/contact">
                  Contact us
                </a>
              ) : (
                <span className="btn btn--primary is-unlinked">Contact us</span>
              )}
              {b ? (
                <a className="btn btn--secondary" href="/v3/home-b/faqs">
                  View all FAQs
                </a>
              ) : (
                <span className="btn btn--secondary is-unlinked">View all FAQs</span>
              )}
            </>
          }
        />

        <ul className="v3-faqs__list">
          {FAQS.map((f, i) => {
            const isOpen = open.has(i);
            return (
              <li key={f.question} className={`v3-accordion${isOpen ? ' is-open' : ''}`}>
                <h3>
                  <button
                    type="button"
                    className="v3-accordion__header"
                    aria-expanded={isOpen}
                    aria-controls={`v3-faq-${i}`}
                    id={`v3-faq-q-${i}`}
                    onClick={() => toggle(i)}
                  >
                    <span className="v3-accordion__question">{f.question}</span>
                    <span className="v3-accordion__icon">
                      <Icon name={isOpen ? 'minus' : 'plus'} size={20} />
                    </span>
                  </button>
                </h3>
                <div
                  className="v3-accordion__answer"
                  id={`v3-faq-${i}`}
                  role="region"
                  aria-labelledby={`v3-faq-q-${i}`}
                  hidden={!isOpen}
                  // The live site's answers, written by the EPIISOD team
                  dangerouslySetInnerHTML={{ __html: f.answer }}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
