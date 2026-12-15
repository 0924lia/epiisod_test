import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import logoMark from "../assets/icons/logo-mark.svg";
import menuLife from "../assets/home/menu-life.jpg";
import menuLocations from "../assets/home/loc-macquarie-park.jpg";
import menuBedford from "../assets/home/loc-bedford.jpg";
import menuContact from "../assets/home/menu-contact.jpg";
import { setScrollLocked } from "../../lib/smoothScroll";
import Icon from "./Icon";
import LoginModal from "./LoginModal";
import "./Nav.css";

type MenuKey = "life" | "location" | "contact";
/** bHref: where it goes on version B (/v3/home-b), which has its own pages */
type PageLink = { title: string; text: string; href?: string; bHref?: string };

/** Version B's pages live under /v3/home-b; the nav links to that version's own pages */
const isVersionB = () => window.location.pathname.startsWith("/v3/home-b");

const LIFE: PageLink[] = [
  {
    title: "Why EPIISOD",
    text: "Design-led homes where your story find its place.",
    href: "/v3/why-epiisod",
    bHref: "/v3/home-b/why-epiisod",
  },
  {
    title: "Blogs",
    text: "Stories, guides and tips for city living.",
    bHref: "/v3/home-b/blogs",
  },
  {
    title: "About us",
    text: "Who we are and what we believe in.",
    bHref: "/v3/home-b/about",
  },
  {
    title: "Promotions",
    text: "Limited-time deals giving more value for your stay.",
    bHref: "/v3/home-b/promotions",
  },
];

const CONTACT: PageLink[] = [
  {
    title: "Contact us",
    text: "Questions about rooms or tours? Get in touch.",
    bHref: "/v3/home-b/contact",
  },
  { title: "FAQs", text: "Quick answers on leases, pricing and moving in.", bHref: "/v3/home-b/faqs" },
];

const COUNTRIES = [
  {
    name: "Australia",
    cities: [
      {
        city: "Sydney",
        properties: [{ name: "Macquarie Park", href: "/v3/locations/macquarie-park", bHref: "/v3/home-b/locations/macquarie-park" }],
      },
      {
        city: "Melbourne",
        properties: [{ name: "Bedford" }, { name: "MacKenzie", soon: true }],
      },
      {
        city: "Perth",
        properties: [
          { name: "Fairway", soon: true },
          { name: "Stirling", soon: true },
        ],
      },
    ],
  },
  {
    name: "United Kingdom",
    cities: [{ city: "London", properties: [{ name: "Euston", soon: true }] }],
  },
];

const MENUS: { key: MenuKey; label: string }[] = [
  { key: "life", label: "Life @ epiisod" },
  { key: "location", label: "Location" },
  { key: "contact", label: "Contact" },
];

/** Version B (Figma 00 Navigation, 238:24475): Location first */
const menus = () => (isVersionB() ? [MENUS[1], MENUS[0], MENUS[2]] : MENUS);

/** Version B's Location menu: the open properties as cards, then what's coming */
const B_PLACES: { name: string; place: string; href?: string; image: string; position?: string }[] = [
  { name: "Macquarie Park", place: "Sydney, AU", href: "/v3/home-b/locations/macquarie-park", image: menuLocations },
  { name: "Bedford", place: "Melbourne, AU", image: menuBedford, position: "center 27%" },
];
const B_SOON = ["MacKenzie, Melbourne", "Fairway, Perth", "Stirling, Perth"];

/**
 * Figma: Location mega menu (238:23257). MACQUARIE PARK and BEDFORD, each with its city
 * (a white card on hover), side by side over "COMING SOON: …".
 */
function LocationCards({ onPoint }: { onPoint?: (i: number) => void }) {
  return (
    <div className="v3-menu__locations is-cards">
      {/* Pointing at a property shows its photo; leaving them goes back to the first */}
      <div className="v3-menu__places" onMouseLeave={() => onPoint?.(0)}>
        {B_PLACES.map((p, i) => {
          const point = { onMouseEnter: () => onPoint?.(i), onFocus: () => onPoint?.(i) };
          const content = (
            <>
              <span className="v3-menu__title">{p.name}</span>
              <span className="type-eyebrow v3-menu__place-city">{p.place}</span>
            </>
          );
          return p.href ? (
            <a key={p.name} className="v3-menu__link v3-menu__place" href={p.href} {...point}>
              {content}
            </a>
          ) : (
            <span key={p.name} className="v3-menu__link v3-menu__place is-unlinked" {...point}>
              {content}
            </span>
          );
        })}
      </div>
      <p className="type-eyebrow v3-menu__coming">
        <strong>Coming soon</strong>: {B_SOON.join(" | ")}
      </p>
    </div>
  );
}

/** Figma: Pill, Accent, Size XS ("SOON!") */
export function SoonPill() {
  return (
    <span className="v3-soon">
      <Icon name="paintBrush" size={12} />
      SOON!
    </span>
  );
}

/** Figma: Navigation Link (title + one-line description; Hover: white card). Pages not designed yet aren't linked. */
function NavLink({ title, text, href: aHref, bHref }: PageLink) {
  const href = isVersionB() ? (bHref ?? aHref) : aHref;
  const content = (
    <>
      <span className="v3-menu__title">{title}</span>
      <span className="type-body-sm v3-menu__text">{text}</span>
    </>
  );
  return href ? (
    <a className="v3-menu__link" href={href}>
      {content}
    </a>
  ) : (
    <span className="v3-menu__link is-unlinked">{content}</span>
  );
}

function MegaMenu({ menu }: { menu: MenuKey }) {
  const [country, setCountry] = useState(0);
  const [place, setPlace] = useState(0);
  const cards = menu === "location" && isVersionB();
  const image = cards ? B_PLACES[place].image : IMAGES[menu];

  return (
    <div
      className="v3-menu v3-paper"
      role="region"
      aria-label={MENUS.find((m) => m.key === menu)!.label}
    >
      <div className="v3-menu__content">
        {menu === "life" && (
          <div className="v3-menu__grid">
            {LIFE.map((l) => (
              <NavLink key={l.title} {...l} />
            ))}
          </div>
        )}

        {menu === "contact" && (
          <div className="v3-menu__row">
            {CONTACT.map((l) => (
              <NavLink key={l.title} {...l} />
            ))}
          </div>
        )}

        {menu === "location" &&
          (isVersionB() ? (
            <LocationCards onPoint={setPlace} />
          ) : (
            <div className="v3-menu__locations">
              <LocationLinks country={country} setCountry={setCountry} />
            </div>
          ))}

        <img
          className="v3-menu__image"
          src={image}
          alt=""
          style={cards && B_PLACES[place].position ? { objectPosition: B_PLACES[place].position } : undefined}
        />
      </div>
    </div>
  );
}

const IMAGES: Record<MenuKey, string> = {
  life: menuLife,
  location: menuLocations,
  contact: menuContact,
};

/** Country toggle + cities with their properties (shared by the mega menu and the panel). */
function LocationLinks({
  country,
  setCountry,
}: {
  country: number;
  setCountry: (i: number) => void;
}) {
  return (
    <>
      <div className="v3-menu__countries" role="tablist" aria-label="Country">
        {COUNTRIES.map((c, i) => (
          <button
            key={c.name}
            type="button"
            role="tab"
            aria-selected={i === country}
            className={`pill v3-menu__country${i === country ? " is-active" : ""}`}
            onClick={() => setCountry(i)}
          >
            {c.name.toUpperCase()}
          </button>
        ))}
      </div>
      <div className="v3-menu__cities">
        {COUNTRIES[country].cities.map((c) => (
          <div key={c.city} className="v3-menu__city">
            <p className="type-eyebrow v3-menu__city-name">{c.city}</p>
            {c.properties.map((p) =>
              "href" in p && p.href ? (
                <a
                  key={p.name}
                  href={isVersionB() && "bHref" in p && p.bHref ? p.bHref : p.href}
                  className="v3-menu__link v3-menu__link--property"
                >
                  <span className="v3-menu__title">{p.name}</span>
                </a>
              ) : (
                <span
                  key={p.name}
                  className="v3-menu__link v3-menu__link--property is-unlinked"
                >
                  <span className="v3-menu__title">{p.name}</span>
                  {"soon" in p && p.soon && <SoonPill />}
                </span>
              ),
            )}
          </div>
        ))}
      </div>
    </>
  );
}

/**
 * Figma: Menu panel (Design System 76:1196), tablet and mobile. Opens below the bar from ☰:
 * an accordion of Life @ EPIISOD, Location and Contact (one open at a time, the mega menus'
 * links), then BOOK A TOUR and the language. Tablet adds the image card to the open section.
 */
function MenuPanel({ onClose }: { onClose: () => void }) {
  const [section, setSection] = useState<MenuKey | null>(null);
  const [country, setCountry] = useState(0);

  return (
    <div className="v3-panel v3-paper" id="v3-menu-panel">
      {menus().map((m) => {
        const open = section === m.key;
        return (
          <div
            key={m.key}
            className={`v3-panel__section${open ? " is-open" : ""}`}
          >
            <button
              type="button"
              className="v3-panel__header"
              aria-expanded={open}
              onClick={() => setSection(open ? null : m.key)}
            >
              {m.label}
              <Icon name="caretDown" size={20} className="v3-panel__chevron" />
            </button>
            {open && (
              <div className="v3-panel__links">
                {m.key === "life" &&
                  LIFE.map((l) => <NavLink key={l.title} {...l} />)}
                {m.key === "contact" &&
                  CONTACT.map((l) => <NavLink key={l.title} {...l} />)}
                {m.key === "location" &&
                  (isVersionB() ? (
                    <LocationCards />
                  ) : (
                    <LocationLinks country={country} setCountry={setCountry} />
                  ))}
                <img className="v3-panel__image" src={IMAGES[m.key]} alt="" />
              </div>
            )}
          </div>
        );
      })}

      <div className="v3-panel__actions">
        <span
          className="btn btn--primary v3-panel__tour is-unlinked"
          onClick={onClose}
        >
          Book a tour
        </span>
        <span
          className="v3-nav__item type-nav is-unlinked"
          aria-label="Language: English"
        >
          <Icon name="globe" />
          en
          <Icon name="caretDown" />
        </span>
      </div>
    </div>
  );
}

/**
 * Figma: navigation (13:514) with its scroll states (30:8113, 47:5093) and menus (16:5513).
 *
 * Over the hero it is the transparent "hero" bar. Past the hero it slides away while the
 * page scrolls down and comes back as the light "Default" bar (white, hairline) as soon as
 * the page scrolls up. Hovering LIFE @ EPIISOD, LOCATION or CONTACT opens its mega menu
 * under the bar (the bar turns light and the page dims); hovering EN opens the language
 * dropdown. Pages behind the menu links aren't designed yet, so they aren't linked.
 */
export type NavMode = "hero" | "shown" | "hidden";

/** How long the bar stays after scrolling up stops (ms) */
const HIDE_AFTER = 1800;

export default function Nav({
  heroRef,
  onModeChange,
}: {
  /** A photo hero the bar sits on transparently; without one the bar is light from the top */
  heroRef?: React.RefObject<HTMLElement>;
  /** Told when the bar slides away or comes back (e.g. so a pinned sub-navigation can sit under it) */
  onModeChange?: (mode: NavMode) => void;
}) {
  const [open, setOpen] = useState<MenuKey | null>(null);
  const [lang, setLang] = useState(false);
  const [panel, setPanel] = useState(false);
  const [login, setLogin] = useState(false);
  const [mode, setMode] = useState<NavMode>(heroRef ? "hero" : "shown");
  const lastY = useRef(0);

  /** Past the hero (or the top), where the bar can hide */
  const past = useRef(false);
  /** Bumped on each scroll up, to restart the countdown to hiding */
  const [wake, setWake] = useState(0);
  /** The pointer or keyboard focus is on the bar */
  const [held, setHeld] = useState(false);

  // Hero bar at the top; past the hero, hide on the way down and show on the way up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const heroEnd = heroRef ? (heroRef.current?.offsetHeight ?? 700) - 72 : 0;
      const delta = y - lastY.current;
      past.current = y > heroEnd;
      if (y <= heroEnd) setMode(heroRef ? "hero" : "shown");
      else if (delta > 4) setMode("hidden");
      else if (delta < -4) {
        setMode("shown");
        setWake((w) => w + 1);
      }
      if (Math.abs(delta) > 4) lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [heroRef]);

  useEffect(() => {
    onModeChange?.(mode);
  }, [mode, onModeChange]);

  // Brought back by scrolling up, the bar slides away again shortly after the scrolling
  // stops, unless it's in use (pointer or focus on it, or a menu or the login open)
  useEffect(() => {
    if (mode !== "shown" || !past.current || held || open || lang || panel || login) return;
    const t = window.setTimeout(() => past.current && setMode("hidden"), HIDE_AFTER);
    return () => window.clearTimeout(t);
  }, [mode, wake, held, open, lang, panel, login]);

  // Close menus when the bar hides; Escape closes them
  useEffect(() => {
    if (mode === "hidden") {
      setOpen(null);
      setLang(false);
    }
  }, [mode]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setLang(false);
        setPanel(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // The panel locks the page behind it, and closes if the screen grows to desktop
  useEffect(() => {
    setScrollLocked(panel);
    if (!panel) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => desktop.matches && setPanel(false);
    desktop.addEventListener("change", onChange);
    return () => {
      desktop.removeEventListener("change", onChange);
      setScrollLocked(false);
    };
  }, [panel]);

  const light = mode === "shown" || open !== null || panel;
  const className = [
    "v3-nav",
    light ? "is-light" : "is-hero",
    mode === "hidden" && !panel ? "is-hidden" : "",
    open ? "is-open" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <div
        className={`v3-nav__dim${open ? " is-visible" : ""}`}
        aria-hidden
        onMouseEnter={() => setOpen(null)}
      />
      <header
        className={className}
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => {
          setHeld(false);
          setOpen(null);
          setLang(false);
        }}
        onFocus={() => setHeld(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHeld(false);
        }}
      >
        <div className="v3-nav__bar">
          <nav className="v3-nav__inner" aria-label="Main">
            <ul className="v3-nav__links">
              {menus().map((m) => (
                <li key={m.key} onMouseEnter={() => setOpen(m.key)}>
                  <button
                    type="button"
                    className={`v3-nav__item type-nav${open === m.key ? " is-active" : ""}`}
                    aria-expanded={open === m.key}
                    onClick={() => setOpen(open === m.key ? null : m.key)}
                    onFocus={() => setOpen(m.key)}
                  >
                    {m.label}
                    <Icon name="caretDown" className="v3-nav__chevron" />
                  </button>
                </li>
              ))}
            </ul>

            <a
              href={isVersionB() ? "/v3/home-b" : "/v3"}
              className="v3-nav__logo"
              aria-label="EPIISOD home"
              onMouseEnter={() => setOpen(null)}
            >
              <span
                className="v3-nav__mark"
                aria-hidden
                style={{ "--logo": `url("${logoMark}")` } as CSSProperties}
              />
            </a>

            <div className="v3-nav__actions" onMouseEnter={() => setOpen(null)}>
              <button
                type="button"
                className="v3-nav__account type-nav"
                aria-haspopup="dialog"
                onClick={() => {
                  setPanel(false);
                  setLogin(true);
                }}
              >
                <span className="v3-nav__avatar">
                  <Icon name="user" />
                </span>
                Log in
              </button>
              <span className="btn btn--sm v3-nav__tour is-unlinked">
                Book a tour
              </span>
              <div
                className="v3-nav__lang-wrap"
                onMouseEnter={() => setLang(true)}
                onMouseLeave={() => setLang(false)}
              >
                <button
                  type="button"
                  className={`v3-nav__item v3-nav__lang type-nav${lang ? " is-active" : ""}`}
                  aria-expanded={lang}
                  aria-label="Language: English"
                  onClick={() => setLang(!lang)}
                >
                  <Icon name="globe" />
                  en
                  <Icon name="caretDown" className="v3-nav__chevron" />
                </button>
                {/* Figma: Dropdown, Type=Language. Switching language isn't built yet */}
                {lang && (
                  <div className="v3-dropdown" role="menu">
                    <p className="type-eyebrow v3-dropdown__header">Language</p>
                    <span
                      className="v3-dropdown__item is-selected"
                      role="menuitemradio"
                      aria-checked
                    >
                      English
                      <Icon name="check" />
                    </span>
                    <span
                      className="v3-dropdown__item is-unlinked"
                      role="menuitemradio"
                      aria-checked={false}
                      lang="zh-Hans"
                    >
                      简体中文
                    </span>
                  </div>
                )}
              </div>
              <button
                type="button"
                className="v3-nav__menu"
                aria-label={panel ? "Close menu" : "Menu"}
                aria-expanded={panel}
                aria-controls="v3-menu-panel"
                onClick={() => setPanel(!panel)}
              >
                <Icon name={panel ? "close" : "list"} size={24} />
              </button>
            </div>
          </nav>
        </div>

        {open && <MegaMenu key={open} menu={open} />}
        {panel && <MenuPanel onClose={() => setPanel(false)} />}
      </header>
      <LoginModal open={login} onClose={() => setLogin(false)} />
    </>
  );
}
