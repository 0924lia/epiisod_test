import { useEffect, useState } from 'react';
import sparkle from '../../assets/blog-b/sparkle.svg';
import Icon from '../Icon';
import FillImg from '../why-b/FillImg';
import AuthorName from './AuthorName';
import { AUDIENCE_LABEL, FEATURED, formatDate, postHref } from './posts';
import './Blog.css';

const HOLD = 7000;

/**
 * Figma: Blogs (version B), Hero (225:13463). "EPIISOD Blogs" over the featured posts, one
 * at a time: date and audience, title, description, author and READ NOW beside the photo
 * with its Feature blog badge. The arrows and counter step through them; they also move
 * on by themselves every few seconds until someone uses the arrows.
 */
export default function BlogHero() {
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const count = FEATURED.length;
  const post = FEATURED[index];

  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % count), HOLD);
    return () => window.clearTimeout(t);
  }, [auto, index, count]);

  const go = (d: number) => {
    setAuto(false);
    setIndex((i) => (i + d + count) % count);
  };

  return (
    <section className="v3-blog-hero" aria-labelledby="v3-blog-hero-title">
      <div className="v3-page v3-blog-hero__inner">
        <h1 id="v3-blog-hero-title" className="type-h1 type-serif v3-blog-hero__title">
          EPIISOD <em>Blogs</em>
        </h1>

        <div className="v3-blog-hero__featured" aria-roledescription="carousel" aria-label="Featured posts">
          {/* key: the text fades in again for each post */}
          <div className="v3-blog-hero__text" key={index} aria-live="polite">
            <p className="type-eyebrow v3-blog-hero__meta">
              {formatDate(post.date, false)}
              <span aria-hidden>|</span>
              {AUDIENCE_LABEL[post.audience]}
            </p>
            <h2 className="type-h2 type-serif v3-blog-hero__headline">{post.title}</h2>
            <p className="type-body-lg v3-blog-hero__description">{post.description}</p>
            <AuthorName author={post.author} />
          </div>

          <div className="v3-blog-hero__actions">
            <a className="btn btn--primary" href={postHref(post)}>
              Read now
            </a>
            <div className="v3-blog-hero__controls">
              <button type="button" className="v3-arrow" aria-label="Previous featured post" onClick={() => go(-1)}>
                <Icon name="caretLeft" size={24} />
              </button>
              <p className="type-body v3-blog-hero__counter">
                {String(index + 1).padStart(2, '0')}/{String(count).padStart(2, '0')}
              </p>
              <button type="button" className="v3-arrow" aria-label="Next featured post" onClick={() => go(1)}>
                <Icon name="caretRight" size={24} />
              </button>
            </div>
          </div>

          <div className="v3-blog-hero__photo">
            {FEATURED.map((p, i) => (
              <div key={i} className={`v3-blog-hero__slide${i === index ? ' is-active' : ''}`} aria-hidden={i !== index}>
                <FillImg src={p.image} position={p.position} />
              </div>
            ))}
            <p className="v3-blog-hero__badge">
              <img src={sparkle} alt="" width={24} height={24} />
              Feature blog
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
