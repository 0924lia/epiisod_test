import { useState } from 'react';
import Icon from '../Icon';
import SectionHeading from '../SectionHeading';
import { FAQS } from '../property/faqContent';
import '../property/Faqs.css';
import './Contact.css';

/** Figma's questions, in its order (its second "Can I view the accommodation…" is a repeat) */
const QUESTIONS = [
  'What documents are required to book a room?',
  'How do I book a room?',
  'What payments do I need to make when applying?',
  'When do I pay my rent?',
  'Is my reservation confirmed once I pay the holding deposit?',
  'Can I view the accommodation before applying?',
  'What is included in my rent?',
  'Can I live with my friends or specify preferences for my roommates?',
  'Can I have additional occupant staying with me throughout my lease?',
];
const ITEMS = QUESTIONS.map((q) => FAQS.find((f) => f.question === q)).filter((f) => f !== undefined);

/**
 * Figma: Contact us, FAQs (243:36312). "Got questions?" with VISIT FAQS beside a column of
 * Accordion items (the property page's, with the live site's answers).
 */
export default function ContactFaqs() {
  const [open, setOpen] = useState<Set<number>>(new Set());
  const toggle = (i: number) =>
    setOpen((o) => {
      const next = new Set(o);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <section className="v3-faqs v3-contact-faqs v3-section" aria-labelledby="v3-contact-faqs-title">
      <div className="v3-page v3-faqs__page">
        <SectionHeading
          serif
          className="v3-faqs__heading v3-contact-faqs__heading"
          eyebrow="Frequently asked questions"
          headline={
            <span id="v3-contact-faqs-title">
              Got <em className="v3-accent">questions</em>?
            </span>
          }
          description="General things you need to know before you move in."
          actions={
            <a className="btn btn--primary" href="/v3/home-b/faqs">
              Visit FAQs
            </a>
          }
        />

        <ul className="v3-faqs__list v3-contact-faqs__list">
          {ITEMS.map((f, i) => {
            const isOpen = open.has(i);
            return (
              <li key={f.question} className={`v3-accordion${isOpen ? ' is-open' : ''}`}>
                <h3>
                  <button
                    type="button"
                    className="v3-accordion__header"
                    aria-expanded={isOpen}
                    aria-controls={`v3-cfaq-${i}`}
                    id={`v3-cfaq-q-${i}`}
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
                  id={`v3-cfaq-${i}`}
                  role="region"
                  aria-labelledby={`v3-cfaq-q-${i}`}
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
