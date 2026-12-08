import partner1 from '../assets/icons/partner-1.svg';
import partner2 from '../assets/icons/partner-2.svg';
import partner3 from '../assets/icons/partner-3.svg';
import './Lifestyle.css';

/** Placeholder partner logos from the design (loremlogo) until the real ones arrive. */
const PARTNERS = [
  { src: partner1, w: 143, h: 22 },
  { src: partner2, w: 140, h: 27 },
  { src: partner3, w: 152, h: 32 },
  { src: partner1, w: 143, h: 22 },
  { src: partner2, w: 140, h: 27 },
  { src: partner3, w: 152, h: 32 },
];

/** Figma: Brand Logo. "Student experience brought to life" and the row of partner logos. */
export default function Partners() {
  return (
    <div className="v3-life__partners">
      <div className="v3-life__partners-heading">
        <p className="type-eyebrow">Partners</p>
        <h3 className="type-h5">Student experience brought to life</h3>
      </div>
      <ul className="v3-life__logos">
        {PARTNERS.map((p, i) => (
          <li key={i}>
            <img src={p.src} alt="Partner logo" width={p.w} height={p.h} loading="lazy" />
          </li>
        ))}
      </ul>
    </div>
  );
}
