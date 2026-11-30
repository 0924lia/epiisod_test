import reading from '../assets/why/story-reading.jpg';
import SectionHeading from './SectionHeading';
import './Subscribe.css';

/**
 * Figma: Why EPIISOD, subscribe (63:8546). "Write your story with EPIISOD" and a BOOK A
 * TOUR button over a photo under a 40% glass-dark overlay. Same fixed-photo window as the
 * homepage's Subscribe, so it shares its styles.
 */
export default function StoryBanner() {
  return (
    <section className="v3-subscribe v3-section" aria-labelledby="v3-story-title">
      <div className="v3-subscribe__bg" aria-hidden>
        <img src={reading} alt="" />
      </div>

      <div className="v3-page v3-subscribe__page">
        <SectionHeading
          align="center"
          surface="dark"
          eyebrow="EPIISOD living"
          headline={
            <span id="v3-story-title">
              Write <em className="v3-accent--highlight">your story</em> with EPIISOD
            </span>
          }
          actions={<span className="btn btn--primary-on-dark is-unlinked">Book a tour</span>}
        />
      </div>
    </section>
  );
}
