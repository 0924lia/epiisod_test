import Icon from './Icon';
import './Pagination.css';

/** Figma: Pagination items: the first and last page, the current one with its neighbours,
    and an ellipsis for each gap, at most 7 */
function pageItems(page: number, pages: number): (number | '…')[] {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
  if (page <= 4) return [1, 2, 3, 4, 5, '…', pages];
  if (page >= pages - 3) return [1, '…', pages - 4, pages - 3, pages - 2, pages - 1, pages];
  return [1, '…', page - 1, page, page + 1, '…', pages];
}

/**
 * Figma: Pagination (225:14801). Desktop: Previous and Next (Carousel arrows, dimmed on the
 * first and last page) around up to seven 48 round pages, the current one in green.
 * Phones: Previous · Page 2 of 12 · Next.
 */
export default function Pagination({ page, pages, onChange }: { page: number; pages: number; onChange: (page: number) => void }) {
  return (
    <nav className="v3-pagination" aria-label="Pagination">
      <button type="button" className="v3-arrow" aria-label="Previous page" disabled={page === 1} onClick={() => onChange(page - 1)}>
        <Icon name="caretLeft" size={24} />
      </button>
      <ul className="v3-pagination__pages">
        {pageItems(page, pages).map((it, i) => (
          <li key={i}>
            {it === '…' ? (
              <span className="v3-pagination__item is-gap">…</span>
            ) : (
              <button
                type="button"
                className={`v3-pagination__item${it === page ? ' is-current' : ''}`}
                aria-current={it === page ? 'page' : undefined}
                aria-label={`Page ${it}`}
                onClick={() => it !== page && onChange(it)}
              >
                {it}
              </button>
            )}
          </li>
        ))}
      </ul>
      <p className="v3-pagination__status">
        Page {page} of {pages}
      </p>
      <button type="button" className="v3-arrow" aria-label="Next page" disabled={page === pages} onClick={() => onChange(page + 1)}>
        <Icon name="caretRight" size={24} />
      </button>
    </nav>
  );
}
