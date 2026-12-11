import { useState } from 'react';
import Icon from '../Icon';
import { FAQS } from '../property/faqContent';
import '../property/Faqs.css';

/** The design's nine questions (the property page has one more) */
const QUESTIONS = FAQS.filter((f) => f.question !== 'Will I be able to select my own desired room?');

/**
 * Figma: section (235:30225). The FAQs as the last part of the room column: FAQS, "Got
 * questions?" and its line, then the Accordion items (Design System 78:9610), each opening
 * to its answer independently of the others.
 */
export default function RoomFaqs() {
  const [open, setOpen] = useState<Set<number>>(new Set());
  const toggle = (i: number) =>
    setOpen((o) => {
      const next = new Set(o);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div className="v3-roomb__block v3-roomfaqs" id="faqs">
      <h2 className="type-eyebrow v3-roomb__eyebrow">FAQs</h2>
      <div className="v3-roomfaqs__intro">
        <h3 className="type-serif v3-roomfaqs__title">Got questions?</h3>
        <p className="type-body">General things you need to know before you move in.</p>
      </div>
      <ul className="v3-roomfaqs__list">
        {QUESTIONS.map((f, i) => {
          const isOpen = open.has(i);
          return (
            <li key={f.question} className={`v3-accordion${isOpen ? ' is-open' : ''}`}>
              <h4>
                <button
                  type="button"
                  className="v3-accordion__header"
                  aria-expanded={isOpen}
                  aria-controls={`v3-roomfaq-${i}`}
                  id={`v3-roomfaq-q-${i}`}
                  onClick={() => toggle(i)}
                >
                  <span className="v3-accordion__question">{f.question}</span>
                  <span className="v3-accordion__icon">
                    <Icon name={isOpen ? 'minus' : 'plus'} size={20} />
                  </span>
                </button>
              </h4>
              <div
                className="v3-accordion__answer"
                id={`v3-roomfaq-${i}`}
                role="region"
                aria-labelledby={`v3-roomfaq-q-${i}`}
                hidden={!isOpen}
                // The live site's answers, written by the EPIISOD team
                dangerouslySetInnerHTML={{ __html: f.answer }}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
