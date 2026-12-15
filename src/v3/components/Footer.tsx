import logo from '../assets/icons/logo-epiisod.svg';
import FooterLogo from './FooterLogo';
import Icon from './Icon';
import type { IconName } from './Icon';
import './Footer.css';

/** bHref: where it goes from version B (the E-mark footer), where that has its own page */
type Link = { label: string; href?: string; bHref?: string; soon?: boolean };

const COLUMNS: { title: string; links: Link[] }[] = [
  {
    title: 'Life @ epiisod',
    links: [
      { label: 'Why EPIISOD', href: '/v3/why-epiisod', bHref: '/v3/home-b/why-epiisod' },
      { label: 'Blogs', bHref: '/v3/home-b/blogs' },
      { label: 'About Us', bHref: '/v3/home-b/about' },
      { label: 'Promotions', bHref: '/v3/home-b/promotions' },
    ],
  },
  {
    title: 'Locations',
    links: [
      { label: 'Macquarie Park', href: '/v3/locations/macquarie-park', bHref: '/v3/home-b/locations/macquarie-park' },
      { label: 'Bedford' },
      { label: 'MacKenzie', soon: true },
      { label: 'Fairway', soon: true },
      { label: 'Stirling', soon: true },
    ],
  },
  { title: 'Contact', links: [{ label: 'Contact Us', bHref: '/v3/home-b/contact' }, { label: 'FAQs', bHref: '/v3/home-b/faqs' }] },
  {
    title: 'Policies & Support',
    links: [
      { label: 'Privacy Policy' },
      { label: 'Cancellation Policy' },
      { label: 'GBV Support' },
      { label: 'GBV Whole-of-Organization Plan' },
    ],
  },
];

const SOCIAL: { name: IconName; label: string }[] = [
  { name: 'facebook', label: 'Facebook' },
  { name: 'instagram', label: 'Instagram' },
  { name: 'tiktok', label: 'TikTok' },
  { name: 'youtube', label: 'YouTube' },
];

/**
 * Figma: footer (Background / Leaf shadow: paper with a soft leaf shadow, bottom right).
 * Links to pages not designed yet render as plain labels.
 */
/** mark (Figma 156:11579): the 156px E mark centred, opening into the wordmark as in v2 (FooterLogo) */
export default function Footer({ variant = 'wordmark' }: { variant?: 'wordmark' | 'mark' | 'simple' }) {
  if (variant === 'simple') return <SimpleFooter />;
  return (
    <footer className="v3-footer v3-paper">
      <div className="v3-footer__leaf" aria-hidden />
      {/* Mark version (Figma 156:12014): the top fades from the sand above into the paper */}
      {variant === 'mark' && <div className="v3-footer__fade" aria-hidden />}
      <div className="v3-page v3-footer__page">
        {variant === 'mark' ? (
          <div className="v3-footer__brand v3-footer__brand--mark">
            <FooterLogo />
          </div>
        ) : (
          <div className="v3-footer__brand">
            <a
              href="/v3"
              className="v3-footer__logo"
              aria-label="EPIISOD home"
              style={{ '--logo': `url("${logo}")` } as React.CSSProperties}
            />
            <p className="type-statement v3-footer__statement">
              Elevated Living for <em>Every Chapter</em>
            </p>
          </div>
        )}

        <nav className="v3-footer__nav" aria-label="Footer">
          {COLUMNS.map((col) => (
            <div key={col.title} className="v3-footer__col">
              <p className="type-nav v3-footer__title">{col.title}</p>
              <ul>
                {col.links.map((link) => {
                  const href = variant === 'mark' ? (link.bHref ?? link.href) : link.href;
                  return (
                    <li key={link.label} className="v3-footer__item">
                      {href ? (
                        <a className="v3-footer__link" href={href}>
                          {link.label}
                        </a>
                      ) : (
                        <span className="v3-footer__link is-unlinked">{link.label}</span>
                      )}
                      {link.soon && (
                        <span className="v3-footer__soon">
                          <Icon name="paintBrush" size={12} />
                          SOON!
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          <div className="v3-footer__col v3-footer__follow">
            <div className="v3-footer__col">
              <p className="type-nav v3-footer__title">Follow us</p>
              <ul className="v3-footer__social">
                {SOCIAL.map((s) => (
                  <li key={s.name}>
                    <span className="v3-footer__social-icon is-unlinked" aria-label={s.label}>
                      <Icon name={s.name} size={20} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            {/* Desktop: Button L; tablet and mobile: Button M */}
            <span className="btn btn--lg btn--primary v3-footer__tour is-unlinked">Book a tour</span>
          </div>
        </nav>
      </div>
    </footer>
  );
}

/**
 * simple (Figma 235:30927): one line on the paper under a hairline: the copyright, the
 * policies in the middle and "Need help? Contact us." For pages that are mostly a task (a room).
 */
function SimpleFooter() {
  const policies = COLUMNS.find((c) => c.title === 'Policies & Support')!.links;
  return (
    <footer className="v3-footer v3-footer--simple v3-paper">
      <div className="v3-footer__leaf" aria-hidden />
      <div className="v3-page v3-footer__line">
        <p className="v3-footer__link v3-footer__copy">© {new Date().getFullYear()} EPIISOD</p>
        <nav aria-label="Policies">
          <ul className="v3-footer__policies">
            {policies.map((link) => (
              <li key={link.label}>
                <span className="v3-footer__link is-unlinked">{link.label}</span>
              </li>
            ))}
          </ul>
        </nav>
        <p className="v3-footer__link v3-footer__help">
          Need help? <a className="v3-footer__contact" href="/v3/home-b/contact">Contact us</a>.
        </p>
      </div>
    </footer>
  );
}
