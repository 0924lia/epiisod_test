import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/smoothScroll';
import life1 from '../../assets/why-b/life-1.jpg';
import life2 from '../../assets/why-b/life-2.jpg';
import life3 from '../../assets/why-b/life-3.jpg';
import life4 from '../../assets/why-b/life-4.jpg';
import life5 from '../../assets/why-b/life-5.jpg';
import cloudLeft from '../../assets/why-b/bg-cloud-left.svg';
import cloudRight from '../../assets/why-b/bg-cloud-right.svg';
import SectionHeading from '../SectionHeading';
import FadeGallery from './FadeGallery';
import './Effortless.css';

const PHOTOS = [life1, life2, life3, life4, life5].map((src) => ({ src }));

const PERKS = [
  '📍 Minutes from uni and Metro',
  '🗝️ Keyless entry',
  '🛜 Unlimited WiFi',
  '✨ EPIISOD Living app',
  '🫶 On-site team to settle in',
];

/**
 * Figma: Why EPIISOD (version B), Effortless living (188:10731). A photo gallery that
 * cross-fades on its own (dots to pick one) beside "Less admin, more living." and the list
 * of what's taken care of, on sand with two white outline shapes behind. The list comes in
 * line by line as it scrolls into view.
 */
export default function Effortless() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.v3-effortless__perks li', {
          y: 24,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.v3-effortless__perks', start: 'top 85%' },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="v3-effortless v3-section" aria-labelledby="v3-effortless-title">
      <img className="v3-effortless__cloud v3-effortless__cloud--left" src={cloudLeft} alt="" aria-hidden />
      <img className="v3-effortless__cloud v3-effortless__cloud--right" src={cloudRight} alt="" aria-hidden />

      <div className="v3-page v3-effortless__page">
        <FadeGallery photos={PHOTOS} className="v3-effortless__gallery" />

        <div className="v3-effortless__text">
          <SectionHeading
            serif
            eyebrow="Effortless living"
            headline={
              <span id="v3-effortless-title">
                Less admin, <em>more living.</em>
              </span>
            }
          />
          <ul className="v3-effortless__perks">
            {PERKS.map((p) => {
              // The emoji stays upright; only the words are italic
              const [emoji, ...words] = p.split(' ');
              return (
                <li key={p}>
                  <span className="v3-effortless__emoji">{emoji}</span> {words.join(' ')}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
