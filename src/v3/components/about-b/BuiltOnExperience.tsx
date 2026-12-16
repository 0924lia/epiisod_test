import sign from '../../assets/about-b/exp-1.jpg';
import lobby from '../../assets/about-b/exp-2.jpg';
import events from '../../assets/about-b/exp-3.jpg';
import rooftop from '../../assets/about-b/exp-4.jpg';
import lounge from '../../assets/about-b/exp-5.jpg';
import brunch from '../../assets/about-b/exp-6.jpg';
import SectionHeading from '../SectionHeading';
import FadeGallery from '../why-b/FadeGallery';
import type { GalleryPhoto } from '../why-b/FadeGallery';
import './BuiltOnExperience.css';

/** In Figma's order, top layer first; crops as placed there */
const PHOTOS: GalleryPhoto[] = [
  { src: sign, crop: [100, 122.5, 0, -22.56] },
  { src: lobby },
  { src: events, crop: [203.74, 249.58, 0, -149.58] },
  { src: rooftop },
  { src: lounge, crop: [100, 122.5, 0, -11.25] },
  { src: brunch, crop: [203.57, 249.37, 0, -8.61] },
];

/**
 * Figma: About (version B), Where it all comes together (222:12667). A cross-fading photo
 * gallery beside "Built on experience", its story and BOOK A TOUR · FIND A ROOM, on sand
 * with the grain.
 */
export default function BuiltOnExperience() {
  return (
    <section className="v3-built v3-section" aria-labelledby="v3-built-title">
      <div className="v3-page v3-built__page">
        <FadeGallery photos={PHOTOS} className="v3-built__gallery" />

        <SectionHeading
          serif
          className="v3-built__text"
          eyebrow="Where it all comes together"
          headline={
            <span id="v3-built-title">
              Built on <em>experience</em>
            </span>
          }
          description={
            <>
              With a strong foundation in student accommodation, EPIISOD is shaped by a deep understanding of how students live, connect,
              and grow.
              <br />
              <br />
              We’ve taken these insights and reimagined them into a more considered living experience – where every detail, from private
              spaces to shared environments, is designed to support both independence and connection.
            </>
          }
          actions={
            <>
              <span className="btn btn--primary is-unlinked">Book a tour</span>
              <a className="btn btn--secondary" href="/v3/home-b/find-a-room">
                Find a room
              </a>
            </>
          }
        />
      </div>
    </section>
  );
}
