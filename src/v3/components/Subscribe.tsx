import { useRef } from 'react';
import { gsap, useGSAP } from '../../lib/smoothScroll';
import running from '../assets/home/subscribe-running.jpg';
import bench from '../assets/home-b/subscribe-bench.jpg';
import reading from '../assets/home-b/subscribe-reading.jpg';
import SignUpForm from './SignUpForm';
import './Subscribe.css';

/**
 * Two versions of the homepage sign-up:
 * - photo (Figma: subscribe 34:12819): the photo stays fixed while the page scrolls past
 *   (the section only uncovers it), under a 40% glass-dark overlay.
 * - light (Figma: subscribe 156:11006): a plain sand section with a serif headline
 *   (Headings serif/h2) and "connected" in deep green, between two photos running off the
 *   screen's edges (156:12923, 156:12926). Their frames hold still while each photo slides
 *   slowly inside as the page scrolls (parallax).
 * Once sent, the form gives way to a thank-you with RETURN (90:8300).
 */
export default function Subscribe({ variant = 'photo' }: { variant?: 'photo' | 'light' }) {
  const light = variant === 'light';
  const sectionRef = useRef<HTMLElement>(null);

  // light: each photo slides inside its still frame as the section crosses the screen
  useGSAP(
    () => {
      if (!light) return;
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.v3-subscribe__photo img').forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -8 },
            {
              yPercent: 8,
              ease: 'none',
              scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          );
        });
      });
    },
    { scope: sectionRef, dependencies: [light] },
  );

  return (
    <section
      ref={sectionRef}
      className={`v3-subscribe ${light ? 'v3-subscribe--light' : ''} v3-section`}
      aria-labelledby="v3-subscribe-title"
    >
      {light && (
        <>
          <div className="v3-subscribe__photo v3-subscribe__photo--left" aria-hidden>
            <img src={bench} alt="" loading="lazy" />
          </div>
          <div className="v3-subscribe__photo v3-subscribe__photo--right" aria-hidden>
            <img src={reading} alt="" loading="lazy" />
          </div>
        </>
      )}
      {!light && (
        <div className="v3-subscribe__bg" aria-hidden>
          <img src={running} alt="" />
        </div>
      )}

      <div className="v3-page v3-subscribe__page">
        <SignUpForm
          titleId="v3-subscribe-title"
          surface={light ? 'light' : 'dark'}
          serif={light}
          eyebrow="Life @ epiisod"
          headline={
            <>
              Stay <em className="v3-subscribe__accent">connected</em> to the story
            </>
          }
          description="Get resident stories, events and early access to new properties and offers, straight to your inbox. No spam, unsubscribe anytime."
          thanks="You’re on the list. Look out for resident stories, events and early offers in your inbox."
        >
          <label className="visually-hidden" htmlFor="v3-sub-name">
            Your name
          </label>
          <input id="v3-sub-name" className="v3-input" name="name" placeholder="Your name" autoComplete="name" required />
          <label className="visually-hidden" htmlFor="v3-sub-email">
            Your email address
          </label>
          <input
            id="v3-sub-email"
            className="v3-input"
            name="email"
            type="email"
            placeholder="Your email address"
            autoComplete="email"
            required
          />
          <button type="submit" className="btn btn--primary v3-subscribe__submit">
            Subscribe
          </button>
        </SignUpForm>
      </div>
    </section>
  );
}
