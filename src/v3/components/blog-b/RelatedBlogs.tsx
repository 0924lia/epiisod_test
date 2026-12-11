import SectionHeading from '../SectionHeading';
import FillImg from '../why-b/FillImg';
import { AUDIENCE_LABEL, formatDate, postHref, relatedTo } from './posts';
import type { Post } from './posts';

/**
 * Figma: Blog detail (version B), Related blogs (226:16445). Three more to read, as plain
 * cards: the square photo with its category, date · audience, title, summary, READ NOW.
 */
export default function RelatedBlogs({ post }: { post: Post }) {
  return (
    <section className="v3-related v3-section" aria-labelledby="v3-related-title">
      <div className="v3-page v3-related__page">
        <SectionHeading
          serif
          headline={
            <span id="v3-related-title">
              Related <em>blogs</em>
            </span>
          }
        />
        <ul className="v3-related__grid">
          {relatedTo(post).map((p) => (
            <li key={p.title} className="v3-related-card">
              <div className="v3-related-card__image">
                <FillImg src={p.image} position={p.position} />
                <span className="pill v3-related-card__category">{p.category.toUpperCase()}</span>
              </div>
              <div className="v3-related-card__text">
                <p className="type-eyebrow v3-blog-card__meta">
                  {formatDate(p.date)}
                  <span aria-hidden>|</span>
                  {AUDIENCE_LABEL[p.audience]}
                </p>
                <h3 className="type-serif v3-blog-card__title">
                  <a className="v3-blog-link" href={postHref(p)}>
                    {p.title}
                  </a>
                </h3>
                <p className="type-body v3-related-card__description">{p.description}</p>
              </div>
              <span className="v3-blog-card__read" aria-hidden>
                Read now
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
