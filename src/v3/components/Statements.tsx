import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/smoothScroll';
import mark from '../assets/icons/token-mark.svg';
import './Statements.css';

/** Metal of the 3D coin: EPIISOD bronze, as in v2 */
const COIN_COLOR = '#c99d6a';
/** Seconds per full turn of the automatic spin (before scroll speeds it up) */
const SPIN_SECONDS = 2.4;
/** Phones: the single-column layout (v3's mobile breakpoint) */
const PHONE_QUERY = '(max-width: 767px)';
const isPhone = () => window.matchMedia(PHONE_QUERY).matches;
/** Where on screen the token travels between as the rows flow past it (parallax). On
 *  phones the rows are short, so the token drifts up the screen instead. */
const TOKEN_SCREEN = { desktop: ['40%', '62%'], phone: ['80%', '32%'] };
/** Desktop: where on screen the coin is when the section first appears. From there it
 *  only falls, revealed as the section's top edge slides up past it. */
const FALL_FROM = 0.3;
/** Extra radius used to part the text ahead of the token's edge, plus more when scrolling
 *  fast so the opening never trails the token. Sized for the 127px desktop token. */
const LEAD = 20;
const LEAD_PER_SPEED = 0.06; // extra px of lead per px/s of scroll speed (capped below)
const LEAD_MAX_EXTRA = 75;
/** Room left between the token's silhouette and the text as it passes */
const CLEARANCE = 6;
/** How far (px) rows near the token bulge away from it, like displaced liquid */
const BULGE = 7;
/** The desktop token's size, that the distances above are tuned for */
const BASE = 127;

/**
 * The lines either side of the centre. `join` marks halves that are one phrase split
 * mid-word (no space between them); the others get a word space.
 */
const ROWS: { left: ReactNode; right: ReactNode; join?: boolean; only?: 'desktop' | 'phone' }[] = [
  {
    left: (
      <>
        Thoughtfully <em>desig</em>
      </>
    ),
    right: (
      <>
        <em>ned</em> student living.
      </>
    ),
    join: true,
  },
  {
    left: 'Live well, study better.',
    right: (
      <>
        An <em>elevated</em> student life.
      </>
    ),
    only: 'desktop',
  },
  // Phones give each of those phrases its own row
  { left: 'Live well, s', right: 'tudy better.', join: true, only: 'phone' },
  {
    left: (
      <>
        An <em>elevated</em>
      </>
    ),
    right: 'student life.',
    only: 'phone',
  },
  {
    left: (
      <>
        Make it <em>your</em>s.
      </>
    ),
    right: 'Wellness,',
  },
  { left: 'Comfort-led design,', right: 'Effortless living.' },
  {
    left: 'Write yo',
    right: (
      <>
        ur <em>story</em>.
      </>
    ),
    join: true,
  },
];

/**
 * The token: the real-time 3D coin (src/lib/coin3d.ts, loaded on demand) drawn into
 * `.v3-token__canvas`. Until it's ready, or without WebGL, a flat token shows.
 */
function Token() {
  return (
    <div className="v3-token">
      <div className="v3-token__coin">
        <div className="v3-token__fallback">
          <img src={mark} width={60} height={60} alt="" />
        </div>
        <div className="v3-token__canvas" />
      </div>
    </div>
  );
}

/**
 * EPIISOD 2.0 global-homepage: the closing statement (156:11082), with the token animated
 * as in v2 (TokenFold). The coin spins on its own while the section is on screen, faster
 * for a moment when you scroll fast. As you scroll it falls through the lines more slowly
 * than the page (parallax), and each line splits around it like liquid: the halves part
 * just ahead of it and flow back together behind it, while nearby lines bulge away. It
 * comes to rest below "Write your story." and fades as the footer arrives.
 * Decorative: the lines repeat the page's headlines.
 */
export default function Statements() {
  const sectionRef = useRef<HTMLElement>(null);
  /** Current spin angle (radians), animated by GSAP and read by the 3D coin */
  const spinRef = useRef({ angle: 0.35 });

  // Load the 3D coin as the section approaches, and draw it every frame while on screen
  useEffect(() => {
    const section = sectionRef.current;
    const host = section?.querySelector<HTMLElement>('.v3-token__canvas');
    if (!section || !host) return;

    let coin: import('../../lib/coin3d').Coin | null = null;
    let cancelled = false;
    let visible = false;
    const draw = () => {
      if (!coin) return;
      coin.setAngle(spinRef.current.angle);
      coin.render();
    };

    const load = async () => {
      try {
        const { createCoin } = await import('../../lib/coin3d');
        if (cancelled) return;
        coin = await createCoin(host, { markUrl: mark, color: COIN_COLOR });
        if (cancelled) return coin.dispose();
        coin.setTilt(0.12);
        section.classList.add('has-3d-coin');
        draw();
        if (visible) gsap.ticker.add(draw);
      } catch {
        // No WebGL (or it failed): the flat token stays
      }
    };

    const near = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          near.disconnect();
          load();
        }
      },
      { rootMargin: '150% 0px' },
    );
    near.observe(section);

    const onScreen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (!coin) return;
      if (visible) gsap.ticker.add(draw);
      else gsap.ticker.remove(draw);
    });
    onScreen.observe(section);

    const ro = new ResizeObserver(() => {
      coin?.resize();
      draw();
    });
    ro.observe(host);

    return () => {
      cancelled = true;
      near.disconnect();
      onScreen.disconnect();
      ro.disconnect();
      gsap.ticker.remove(draw);
      coin?.dispose();
    };
  }, []);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const coin = section?.querySelector<HTMLElement>('.v3-token__coin');
      if (!section || !coin) return;
      const spinner = spinRef.current;
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Spin while on screen; scrolling faster spins it faster for a moment
        const spin = gsap.to(spinner, {
          angle: `+=${Math.PI * 2}`,
          duration: SPIN_SECONDS,
          ease: 'none',
          repeat: -1,
          paused: true,
        });
        gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            onToggle: (self) => (self.isActive ? spin.play() : spin.pause()),
            onUpdate: (self) => {
              const boost = 1 + Math.min(2.5, Math.abs(self.getVelocity()) / 1200);
              gsap.to(spin, { timeScale: boost, duration: 0.6, ease: 'power2.out', overwrite: true });
            },
          },
        });
      });

      // The token travels through the rows, splitting each one. Re-run when crossing the
      // phone breakpoint, where the set of rows changes.
      mm.add({ motion: '(prefers-reduced-motion: no-preference)', phone: PHONE_QUERY }, (ctx) => {
        if (!ctx.conditions?.motion) return;
        const rows = gsap.utils.toArray<HTMLElement>('.v3-statements__row').filter((row) => row.offsetParent !== null);
        const token = section.querySelector<HTMLElement>('.v3-token')!;
        const k = () => token.offsetHeight / BASE;

        // Offsets within the section (offsets ignore transforms, so they're stable)
        const topIn = (el: HTMLElement) => {
          let top = 0;
          for (let n: HTMLElement | null = el; n && n !== section; n = n.offsetParent as HTMLElement | null) {
            top += n.offsetTop;
          }
          return top;
        };
        // The token's laid-out spot is its end point, below the last row. On phones it
        // starts just far enough above the first row that every row begins closed.
        const endCentre = () => topIn(token) + token.offsetHeight / 2;
        const startCentre = () => topIn(rows[0]) - (token.offsetHeight / 2 + (LEAD + LEAD_MAX_EXTRA) * k() + 8);

        // Liquid parting: halves open quickly just ahead of the token, then ease back
        // together slowly (no overshoot, so letters never collide); nearby rows bulge away
        const lastPush = new Map<Element, number>();
        const flow = (el: Element, x: number) => {
          const prev = lastPush.get(el) ?? 0;
          if (Math.abs(x - prev) < 0.5) return;
          lastPush.set(el, x);
          const opening = Math.abs(x) > Math.abs(prev);
          gsap.to(el, { x, duration: opening ? 0.12 : 1.3, ease: opening ? 'power2.out' : 'expo.out', overwrite: true });
        };
        const bulgeTo = rows.map((row) => gsap.quickTo(row, 'y', { duration: 0.9, ease: 'back.out(2)' }));

        // Scroll speed (px/s), measured every frame and eased so it settles to 0 at rest
        let speed = 0;
        let lastY = window.scrollY;
        let lastT = performance.now();
        const cut = () => {
          const now = performance.now();
          const dt = Math.max(1, now - lastT);
          const v = (Math.abs(window.scrollY - lastY) / dt) * 1000;
          speed += (v - speed) * 0.2;
          lastY = window.scrollY;
          lastT = now;

          const c = coin.getBoundingClientRect();
          const cy = c.top + c.height / 2;
          const scale = k();
          const R = c.height / 2 + (LEAD + Math.min(LEAD_MAX_EXTRA, speed * LEAD_PER_SPEED)) * scale;
          rows.forEach((row, i) => {
            const r = row.getBoundingClientRect();
            const rowCentre = r.top + r.height / 2;
            // The text band covers ascenders and descenders
            const inkTop = r.top + r.height * 0.1;
            const inkBottom = r.bottom - r.height * 0.02;
            const dy = cy < inkTop ? inkTop - cy : cy > inkBottom ? cy - inkBottom : 0;
            const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
            const push = dy < R ? Math.max(0, Math.sqrt(R * R - dy * dy) + CLEARANCE - gap / 2) : 0;
            flow(row.children[0], -push);
            flow(row.children[1], push);
            const d = rowCentre - cy;
            const near = Math.max(0, 1 - Math.abs(d) / (R * 2.2));
            bulgeTo[i](Math.sign(d) * near * BULGE * scale);
          });
        };

        // Recompute the split every frame while on screen, so rows keep relaxing closed
        // behind the token after scrolling stops
        ScrollTrigger.create({
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => {
            if (self.isActive) {
              gsap.ticker.add(cut);
            } else {
              gsap.ticker.remove(cut);
              lastPush.clear();
              gsap.set(rows.flatMap((row) => Array.from(row.children)), { x: 0, overwrite: true });
              gsap.set(rows, { y: 0, overwrite: true });
            }
          },
        });

        // Parallax travel: the rows scroll past at normal speed while the token drifts down
        // the screen more slowly (up, on phones), between the TOKEN_SCREEN points
        const screenSpan = () => TOKEN_SCREEN[isPhone() ? 'phone' : 'desktop'];
        const fallStart = () => window.innerHeight * FALL_FROM - (window.innerHeight + endCentre());
        gsap.fromTo(
          coin,
          { y: () => (isPhone() ? startCentre() - endCentre() : fallStart()) },
          {
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: () => (isPhone() ? `top+=${startCentre()} ${screenSpan()[0]}` : 'top bottom'),
              end: () => `top+=${endCentre()} ${screenSpan()[1]}`,
              scrub: isPhone() ? 0.6 : true,
              invalidateOnRefresh: true,
            },
          },
        );

        // Desktop entry: the coin falls in from above, so it stays hidden until it's inside
        // this section, then fades in and grows from 80% over the next stretch of its fall
        // (measured against the section's top edge, so it never shows cut off by it)
        if (!isPhone()) {
          const reveal = () => {
            const c = coin.getBoundingClientRect();
            const top = section.getBoundingClientRect().top;
            const p = gsap.utils.clamp(0, 1, (c.top - top) / (c.height * 0.8));
            gsap.set(coin, { opacity: p, scale: 0.8 + 0.2 * p });
          };
          // Hidden from the start: before this section reaches the screen, the coin waits
          // above it, over the section before (subscribe)
          gsap.set(coin, { opacity: 0, scale: 0.8 });
          ScrollTrigger.create({
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            onUpdate: reveal,
            onRefresh: reveal,
            onLeaveBack: () => gsap.set(coin, { opacity: 0, scale: 0.8 }),
          });
        }

        // Exit: as the footer comes up, the resting coin fades and settles to 80% (on the
        // outer token, so it never fights the entry tween on the coin)
        gsap.fromTo(
          token,
          { opacity: 1, scale: 1 },
          {
            opacity: 0,
            scale: 0.8,
            ease: 'power1.in',
            scrollTrigger: { trigger: section, start: 'bottom 70%', end: 'bottom 25%', scrub: 1.2, invalidateOnRefresh: true },
          },
        );

        return () => gsap.ticker.remove(cut);
      });
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="v3-statements" aria-hidden>
      <div className="v3-statements__rows">
        {ROWS.map((row, i) => (
          <div
            key={i}
            className={`v3-statements__row${row.join ? ' v3-statements__row--join' : ''}${row.only ? ` v3-statements__row--${row.only}` : ''}`}
          >
            <p className="v3-statements__half v3-statements__half--left">
              <span>{row.left}</span>
            </p>
            <p className="v3-statements__half v3-statements__half--right">{row.right}</p>
          </div>
        ))}
        <Token />
      </div>
    </section>
  );
}
