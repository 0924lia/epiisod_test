import { useEffect, useMemo, useRef, useState } from 'react';
import { scrollToY } from '../../../lib/smoothScroll';
import Icon from '../Icon';
import type { IconName } from '../Icon';
import FillImg from '../why-b/FillImg';
import AuthorName from './AuthorName';
import { ALL_POSTS, AUDIENCE_LABEL, bodyOf, formatDate, slugOf } from './posts';
import type { Post } from './posts';

/**
 * Figma: Blog detail (version B), the article (226:15782). The cover photo, title, author
 * and date, then the sections with a photo after the third. Beside it, kept in view as the
 * article scrolls: Contents, with a bar showing how far you've read and the section you're
 * in picked out in green italic (click one to jump to it), and Share.
 */
export default function BlogArticle({ post }: { post: Post }) {
  const sections = useMemo(() => bodyOf(post), [post]);
  const slug = slugOf(post);
  // The photo partway down: the post's own, or another from the same category
  const inline = post.inline ?? {
    image: (ALL_POSTS.find((p) => p.image !== post.image && p.category === post.category) ?? ALL_POSTS.find((p) => p.image !== post.image))!
      .image,
  };

  const articleRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState(0);

  // Where you are: the last section whose title has passed the top third of the window,
  // and how far through the article you've read
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const article = articleRef.current;
      if (!article) return;
      const line = window.innerHeight / 3;
      const heads = sections.map((_, i) => document.getElementById(`${slug}-${i}`));
      let at = 0;
      heads.forEach((h, i) => {
        if (h && h.getBoundingClientRect().top <= line) at = i;
      });
      setCurrent(at);
      const r = article.getBoundingClientRect();
      const read = Math.min(1, Math.max(0, (line - r.top) / r.height));
      trackRef.current?.style.setProperty('--read', String(read));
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
  }, [sections, slug]);

  const jumpTo = (i: number) => {
    const h = document.getElementById(`${slug}-${i}`);
    if (h) scrollToY(h.getBoundingClientRect().top + window.scrollY - 120);
  };

  // Share: copy the link, or post it to Facebook
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: nothing to do */
    }
  };
  const here = encodeURIComponent(typeof window === 'undefined' ? '' : window.location.href);
  const text = encodeURIComponent(post.title);
  /** Where each network shares to; those without a web share (Instagram, TikTok, Discord) show as icons only */
  const SHARE: { name: IconName; label: string; href?: string }[] = [
    { name: 'facebook', label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${here}` },
    { name: 'instagram', label: 'Instagram' },
    { name: 'threads', label: 'Threads', href: `https://www.threads.net/intent/post?text=${text}%20${here}` },
    { name: 'tiktok', label: 'TikTok' },
    { name: 'x', label: 'X', href: `https://x.com/intent/post?text=${text}&url=${here}` },
    { name: 'discord', label: 'Discord' },
  ];

  return (
    <section className="v3-article v3-section" aria-labelledby="v3-article-title">
      <div className="v3-page v3-article__page">
        <article className="v3-article__main" ref={articleRef}>
          <header className="v3-article__header">
            <nav className="v3-breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li>
                  <a href="/v3/home-b">Home</a>
                </li>
                <li>
                  <a href="/v3/home-b/blogs">Blogs</a>
                </li>
                <li aria-current="page">{post.title}</li>
              </ol>
            </nav>
            <div className="v3-article__cover">
              <FillImg src={post.image} position={post.position} />
            </div>
            <div className="v3-article__details">
              <div className="v3-article__tags">
                <p className="v3-article__pills">
                  <span className="pill v3-article__pill">{AUDIENCE_LABEL[post.audience].toUpperCase()}</span>
                  <span className="pill v3-article__pill is-accent">{post.category.toUpperCase()}</span>
                </p>
                <p className="type-nav v3-article__date">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                </p>
              </div>
              <h1 id="v3-article-title" className="type-h3 type-serif v3-article__title">
                {post.title}
              </h1>
              <AuthorName author={post.author} />
            </div>
          </header>

          {sections.map((s, i) => (
            <div key={i} className="v3-article__part">
              <div className="v3-article__section">
                <h2 id={`${slug}-${i}`} className="type-h4 type-serif v3-article__heading">
                  {s.title}
                </h2>
                {s.paragraphs.map((p, k) => (
                  <p key={k} className="type-body">
                    {p}
                  </p>
                ))}
              </div>
              {i === 2 && (
                <div className="v3-article__photo">
                  <FillImg src={inline.image} position={inline.position} />
                </div>
              )}
            </div>
          ))}
        </article>

        <aside className="v3-article__aside" aria-label="About this article">
          <nav className="v3-article__contents" aria-labelledby="v3-article-contents">
            <p id="v3-article-contents" className="type-nav v3-article__label">
              Contents
            </p>
            <div className="v3-article__toc">
              <span className="v3-article__track" ref={trackRef} aria-hidden />
              <ol>
                {sections.map((s, i) => (
                  <li key={i}>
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

          <div className="v3-article__share">
            <p className="type-nav v3-article__label">Share</p>
            <ul className="v3-article__social">
              <li>
                <button type="button" className="v3-article__share-link" aria-label="Copy link" onClick={copy}>
                  <Icon name="link" size={24} />
                </button>
              </li>
              {SHARE.map((n) => (
                <li key={n.name}>
                  {n.href ? (
                    <a className="v3-article__share-link" href={n.href} target="_blank" rel="noreferrer" aria-label={`Share on ${n.label}`}>
                      <Icon name={n.name} size={24} />
                    </a>
                  ) : (
                    <span className="v3-article__share-link is-unlinked" aria-label={n.label}>
                      <Icon name={n.name} size={24} />
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <p className={`v3-article__copied${copied ? ' is-shown' : ''}`} aria-live="polite">
              {copied ? 'Link copied' : ''}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
