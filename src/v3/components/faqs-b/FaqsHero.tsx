import { useEffect, useState } from 'react';
import Icon from '../Icon';
import { FAQ_CATEGORIES } from './faqData';
import '../property/Faqs.css';
import './Faqs.css';

/** The category in the address (#booking …), if there is one */
const fromHash = () => FAQ_CATEGORIES.find((c) => c.id === window.location.hash.slice(1))?.id ?? FAQ_CATEGORIES[0].id;

/**
 * Figma: FAQs (version B), Hero (250:11733). "Frequently asked questions" and the category
 * tags (the chosen one in mahogany) on the left, kept in view; on the right, the category's
 * questions as Accordion items on a white card, each opening to the live site's answer.
 * The category goes in the address (#moving-in …), so a link can open the page on one.
 */
export default function FaqsHero() {
  const [category, setCategory] = useState(fromHash);
  const [open, setOpen] = useState<Set<number>>(new Set());
  const current = FAQ_CATEGORIES.find((c) => c.id === category)!;

  useEffect(() => {
    const onHash = () => {
      setCategory(fromHash());
      setOpen(new Set());
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const choose = (id: string) => {
    setCategory(id);
    setOpen(new Set());
    window.history.replaceState(null, '', `#${id}`);
  };

  const toggle = (i: number) =>
    setOpen((o) => {
      const next = new Set(o);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <section className="v3-faqsb" aria-labelledby="v3-faqsb-title">
      <div className="v3-page v3-faqsb__page">
        <div className="v3-faqsb__side">
          <h1 id="v3-faqsb-title" className="type-h1 type-serif">
            Frequently asked <em className="v3-accent">questions</em>
          </h1>
          <div className="v3-faqsb__tags" role="group" aria-label="Categories">
            {FAQ_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`v3-faqsb__tag${c.id === category ? ' is-active' : ''}`}
                aria-pressed={c.id === category}
                aria-controls="v3-faqsb-list"
                onClick={() => choose(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <ul className="v3-faqsb__list" id="v3-faqsb-list" aria-label={`${current.label} questions`}>
          {current.items.map((f, i) => {
            const isOpen = open.has(i);
            return (
              <li key={`${category}-${i}`} className={`v3-accordion${isOpen ? ' is-open' : ''}`}>
                <h2>
                  <button
                    type="button"
                    className="v3-accordion__header"
                    aria-expanded={isOpen}
                    aria-controls={`v3-faqsb-${category}-${i}`}
                    id={`v3-faqsb-q-${category}-${i}`}
                    onClick={() => toggle(i)}
                  >
                    <span className="v3-accordion__question">{f.question}</span>
                    <span className="v3-accordion__icon">
                      <Icon name={isOpen ? 'minus' : 'plus'} size={20} />
                    </span>
                  </button>
                </h2>
                <div
                  className="v3-accordion__answer"
                  id={`v3-faqsb-${category}-${i}`}
                  role="region"
                  aria-labelledby={`v3-faqsb-q-${category}-${i}`}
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
