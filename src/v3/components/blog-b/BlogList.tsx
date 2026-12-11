import { useMemo, useRef, useState } from 'react';
import { scrollToY } from '../../../lib/smoothScroll';
import Icon from '../Icon';
import SectionHeading from '../SectionHeading';
import FillImg from '../why-b/FillImg';
import AuthorName from './AuthorName';
import { AUDIENCE_LABEL, CATEGORIES, POSTS, formatDate, postHref } from './posts';
import type { Audience, Category, Post } from './posts';

const PER_PAGE = 8;

const AUDIENCES: { value: Audience | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'parents', label: 'For parents' },
  { value: 'students', label: 'For students' },
];

/** Figma: Pagination items: the first and last page, the current one with its neighbours,
    and an ellipsis for each gap, at most 7 */
function pageItems(page: number, pages: number): (number | '…')[] {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
  if (page <= 4) return [1, 2, 3, 4, 5, '…', pages];
  if (page >= pages - 3) return [1, '…', pages - 4, pages - 3, pages - 2, pages - 1, pages];
  return [1, '…', page - 1, page, page + 1, '…', pages];
}

/**
 * Figma: Blogs (version B), Good reads (225:13931). The heading with a search field, the
 * filters on the left (who it's for, applied at once; categories, applied with APPLY) and
 * the posts on the right, eight to a page with pagination under them.
 */
export default function BlogList() {
  const [query, setQuery] = useState('');
  const [audience, setAudience] = useState<Audience | 'all'>('all');
  // Ticked boxes, and the ones applied to the list
  const [ticked, setTicked] = useState<Category[]>([]);
  const [applied, setApplied] = useState<Category[]>([]);
  const [page, setPage] = useState(1);
  const headRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  const counts = useMemo(() => {
    const c = Object.fromEntries(CATEGORIES.map((k) => [k, 0])) as Record<Category, number>;
    POSTS.forEach((p) => c[p.category]++);
    return c;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return POSTS.filter(
      (p) =>
        (audience === 'all' || p.audience === audience) &&
        (applied.length === 0 || applied.includes(p.category)) &&
        (!q || `${p.title} ${p.description} ${p.category}`.toLowerCase().includes(q)),
    );
  }, [query, audience, applied]);

  const pages = Math.max(1, Math.ceil(results.length / PER_PAGE));
  const current = Math.min(page, pages);
  const shown = results.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  const goTo = (p: number) => {
    setPage(p);
    // Back to the top of the results, with focus on their heading
    const head = headRef.current;
    if (head) scrollToY(head.getBoundingClientRect().top + window.scrollY - 96);
    titleRef.current?.focus({ preventScroll: true });
  };

  const toggle = (c: Category) => setTicked((t) => (t.includes(c) ? t.filter((x) => x !== c) : [...t, c]));
  const clear = () => {
    setTicked([]);
    setApplied([]);
    setAudience('all');
    setQuery('');
    setPage(1);
  };

  return (
    <section className="v3-blog-list v3-section" aria-labelledby="v3-blog-list-title">
      <div className="v3-page v3-blog-list__page">
        <div className="v3-blog-list__head" ref={headRef}>
          <SectionHeading
            serif
            eyebrow="Blogs"
            className="v3-blog-list__heading"
            headline={
              <span id="v3-blog-list-title" ref={titleRef} tabIndex={-1}>
                Good <em>reads</em>
              </span>
            }
          />
          <label className="v3-blog-search">
            <span className="visually-hidden">Search blogs</span>
            <input
              type="search"
              placeholder="Search blogs..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
            />
            <Icon name="search" size={20} />
          </label>
        </div>

        <div className="v3-blog-list__body">
          <aside className="v3-blog-filters" aria-label="Filters">
            <div className="v3-blog-filters__group" role="group" aria-labelledby="v3-blog-audience">
              <p id="v3-blog-audience" className="type-eyebrow v3-blog-filters__title">
                Audience
              </p>
              <div className="v3-blog-filters__audience">
                {AUDIENCES.map((a) => (
                  <button
                    key={a.value}
                    type="button"
                    className={`v3-blog-tag${audience === a.value ? ' is-active' : ''}`}
                    aria-pressed={audience === a.value}
                    onClick={() => {
                      setAudience(a.value);
                      setPage(1);
                    }}
                  >
                    {a.label}
                  </button>
                ))}
              </div>
            </div>

            <fieldset className="v3-blog-filters__categories">
              <legend className="type-eyebrow v3-blog-filters__label">Category filter</legend>
              <div className="v3-blog-filters__boxes">
                {CATEGORIES.map((c) => (
                  <label key={c} className="v3-blog-check">
                    <input type="checkbox" checked={ticked.includes(c)} onChange={() => toggle(c)} />
                    <span className="v3-blog-check__box" aria-hidden>
                      <Icon name="check" size={14} />
                    </span>
                    <span className="type-body">
                      {c} <span className="v3-blog-check__count">({counts[c]})</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Only once a category is ticked, or while some are applied */}
            {(ticked.length > 0 || applied.length > 0) && (
              <div className="v3-blog-filters__actions">
                <button
                  type="button"
                  className="btn btn--xs btn--primary"
                  onClick={() => {
                    setApplied(ticked);
                    setPage(1);
                  }}
                >
                  Apply
                </button>
                <button type="button" className="btn btn--xs btn--secondary" onClick={clear}>
                  Clear
                </button>
              </div>
            )}
          </aside>

          <div className="v3-blog-list__results">
            <p className="visually-hidden" aria-live="polite">
              {results.length} {results.length === 1 ? 'post' : 'posts'}
            </p>
            {shown.length ? (
              <ul className="v3-blog-list__posts">
                {shown.map((p) => (
                  <PostCard key={p.title} post={p} />
                ))}
              </ul>
            ) : (
              <div className="v3-blog-list__empty">
                <p className="type-h4 type-serif">No posts match those filters yet.</p>
                <button type="button" className="btn btn--secondary" onClick={clear}>
                  Clear filters
                </button>
              </div>
            )}

            {pages > 1 && (
              <nav className="v3-pagination" aria-label="Pagination">
                <button
                  type="button"
                  className="v3-arrow"
                  aria-label="Previous page"
                  disabled={current === 1}
                  onClick={() => goTo(current - 1)}
                >
                  <Icon name="caretLeft" size={24} />
                </button>
                <ul className="v3-pagination__pages">
                  {pageItems(current, pages).map((it, i) => (
                    <li key={i}>
                      {it === '…' ? (
                        <span className="v3-pagination__item is-gap">…</span>
                      ) : (
                        <button
                          type="button"
                          className={`v3-pagination__item${it === current ? ' is-current' : ''}`}
                          aria-current={it === current ? 'page' : undefined}
                          aria-label={`Page ${it}`}
                          onClick={() => it !== current && goTo(it)}
                        >
                          {it}
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
                <p className="v3-pagination__status">
                  Page {current} of {pages}
                </p>
                <button
                  type="button"
                  className="v3-arrow"
                  aria-label="Next page"
                  disabled={current === pages}
                  onClick={() => goTo(current + 1)}
                >
                  <Icon name="caretRight" size={24} />
                </button>
              </nav>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Figma: Card (blog list): the square photo with its category, then date · audience, title, description, author and READ NOW */
function PostCard({ post }: { post: Post }) {
  return (
    <li className="v3-blog-card">
      <div className="v3-blog-card__image">
        <FillImg src={post.image} position={post.position} />
        <span className="pill v3-blog-card__category">{post.category.toUpperCase()}</span>
      </div>
      <div className="v3-blog-card__body">
        <div className="v3-blog-card__text">
          <p className="type-eyebrow v3-blog-card__meta">
            {formatDate(post.date)}
            <span aria-hidden>|</span>
            {AUDIENCE_LABEL[post.audience]}
          </p>
          <h3 className="type-serif v3-blog-card__title">
            <a className="v3-blog-link" href={postHref(post)}>
              {post.title}
            </a>
          </h3>
          <p className="type-body v3-blog-card__description">{post.description}</p>
        </div>
        <div className="v3-blog-card__ctas">
          <AuthorName author={post.author} />
          <span className="v3-blog-card__read" aria-hidden>
            Read now
          </span>
        </div>
      </div>
    </li>
  );
}
