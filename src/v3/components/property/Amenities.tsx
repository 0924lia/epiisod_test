import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import Icon from '../Icon';
import SectionHeading from '../SectionHeading';
import { AMENITY_GROUPS, FACADE, PROPERTY } from './propertyData';
import './Amenities.css';
import { useVersionB } from './variant';

// three.js is big: only load the viewer when someone opens the 3D facade
const BuildingViewer = lazy(() => import('./BuildingViewer'));
const MODEL = '/models/macquarie-park-building.glb';

const AMENITIES = AMENITY_GROUPS.flatMap((g) => g.items);

type Mode = 'photos' | '3d';

/**
 * Figma: Amenities (70:7491; 3D facade 77:10234; an amenity chosen 77:10342). The amenities
 * in four groups beside a media card that switches between Photos (a carousel of the
 * amenities' photos, one dot each) and the 3D facade (the building, drag to look around).
 * Choosing an amenity shows it in whichever view is open: its photo (the carousel and dots
 * follow), or in 3D the camera moves round to it, it's lit and a callout card points at it.
 * "View Facade" goes back to the whole building. The arrows step through the amenities
 * (in 3D, starting from the whole facade).
 */
export default function Amenities() {
  const b = useVersionB();
  const [mode, setMode] = useState<Mode>('photos');
  /** The amenity chosen (-1: none yet; Photos shows the first, 3D the whole facade) */
  const [chosen, setChosen] = useState(-1);
  const [loaded, setLoaded] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const mediaRef = useRef<HTMLDivElement>(null);

  // Pause the 3D rendering while the card is off screen
  useEffect(() => {
    const el = mediaRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { rootMargin: '20% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const amenity = chosen >= 0 ? AMENITIES[chosen] : null;
  /** The photo shown in Photos */
  const photo = Math.max(chosen, 0);

  // Arrows: each amenity in Photos; the facade, then each amenity, in 3D
  const first = mode === 'photos' ? 0 : -1;
  const last = AMENITIES.length - 1;
  const at = mode === 'photos' ? photo : chosen;
  const step = (dir: 1 | -1) => setChosen(Math.min(Math.max(at + dir, first), last));

  let index = -1;

  return (
    <section id="amenities" className="v3-amenities v3-section v3-paper" aria-labelledby="v3-amenities-title">
      <div className="v3-page v3-amenities__page">
        <div className="v3-amenities__copy">
          <SectionHeading
            serif={b}
            eyebrow="Amenities"
            headline={
              <span id="v3-amenities-title">
                Thoughtfully designed <em className="v3-accent">student housing</em> in {PROPERTY.city}
              </span>
            }
          />

          <div className="v3-amenities__groups">
            {AMENITY_GROUPS.map((g) => (
              <div key={g.name} className="v3-amenities__group">
                <h3 className="v3-amenities__group-name">{g.name}</h3>
                <ul>
                  {g.items.map((a) => {
                    index += 1;
                    const i = index;
                    const on = chosen === i;
                    return (
                      <li key={a.title}>
                        <button
                          type="button"
                          className={`v3-amenities__item${on ? ' is-active' : ''}`}
                          aria-pressed={on}
                          onClick={() => setChosen(i)}
                        >
                          {a.title}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <div className="v3-amenities__actions">
            <a href={PROPERTY.experience} className="btn btn--secondary" target="_blank" rel="noopener">
              Enter the experience
            </a>
            <div className="v3-amenities__arrows">
              <button type="button" className="v3-arrow" aria-label="Previous" disabled={at === first} onClick={() => step(-1)}>
                <Icon name="caretLeft" size={24} />
              </button>
              <button type="button" className="v3-arrow" aria-label="Next" disabled={at === last} onClick={() => step(1)}>
                <Icon name="caretRight" size={24} />
              </button>
            </div>
          </div>
        </div>

        <div ref={mediaRef} className={`v3-amenities__media is-${mode}`}>
          {/* Photos */}
          <div className="v3-amenities__photos" aria-hidden={mode !== 'photos'}>
            {AMENITIES.map((a, i) => (
              <img key={a.title} src={a.image} alt="" className={i === photo ? 'is-active' : ''} loading={i ? 'lazy' : undefined} />
            ))}
            {/* The amenity's name over the dots (70:7493) */}
            <div className="v3-amenities__foot">
              <p className="type-body v3-amenities__caption" key={photo} aria-live="polite">
                {AMENITIES[photo].title}
              </p>
              <div className="v3-amenities__dots">
                {AMENITIES.map((a, i) => (
                  <button
                    key={a.title}
                    type="button"
                    className={`v3-dot${i === photo ? ' is-active' : ''}`}
                    aria-label={a.title}
                    aria-current={i === photo}
                    onClick={() => setChosen(i)}
                    tabIndex={mode === 'photos' ? 0 : -1}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* 3D facade: loaded the first time it's opened */}
          {mode === '3d' && (
            <div className="v3-a3d">
              <Suspense fallback={null}>
                <BuildingViewer
                  src={MODEL}
                  view={amenity?.view ?? FACADE.view}
                  parts={amenity?.parts ?? FACADE.parts}
                  callout={amenity ? { title: amenity.title, text: amenity.text, image: amenity.image, anchor: amenity.anchor } : null}
                  active={onScreen}
                  onLoaded={() => setLoaded(true)}
                />
              </Suspense>
              {!loaded && <p className="v3-a3d__loading">Loading the building…</p>}
              <div className="v3-a3d__foot">
                <button type="button" className="v3-a3d__facade" onClick={() => setChosen(-1)}>
                  View Facade
                </button>
                <p className="v3-a3d__hint">
                  <Icon name="handPointing" />
                  Drag to look around
                </p>
              </div>
            </div>
          )}

          {/* Figma: Switch (Photos | 3D Facade) */}
          <div className="v3-switch" role="group" aria-label="Show">
            <button
              type="button"
              className={mode === 'photos' ? 'is-active' : ''}
              aria-pressed={mode === 'photos'}
              onClick={() => setMode('photos')}
            >
              <Icon name="image" />
              Photos
            </button>
            <button type="button" className={mode === '3d' ? 'is-active' : ''} aria-pressed={mode === '3d'} onClick={() => setMode('3d')}>
              <Icon name="cube" />
              3D Facade
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
