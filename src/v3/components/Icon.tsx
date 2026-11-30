import type { CSSProperties } from 'react';
import chat from '../assets/icons/chat.svg';
import check from '../assets/icons/check.svg';
import close from '../assets/icons/x.svg';
import arrowRight from '../assets/icons/arrow-right.svg';
import envelope from '../assets/icons/envelope.svg';
import caretDown from '../assets/icons/caret-down.svg';
import caretLeft from '../assets/icons/caret-left.svg';
import caretRight from '../assets/icons/caret-right.svg';
import closedCaptioning from '../assets/icons/closed-captioning.svg';
import cornersIn from '../assets/icons/corners-in.svg';
import cornersOut from '../assets/icons/corners-out.svg';
import globe from '../assets/icons/globe.svg';
import graduationCap from '../assets/icons/graduation-cap.svg';
import list from '../assets/icons/list.svg';
import mapPin from '../assets/icons/map-pin.svg';
import paintBrush from '../assets/icons/paint-brush.svg';
import pause from '../assets/icons/pause.svg';
import play from '../assets/icons/play.svg';
import quotes from '../assets/icons/quotes.svg';
import search from '../assets/icons/search.svg';
import speakerHigh from '../assets/icons/speaker-high.svg';
import speakerSlash from '../assets/icons/speaker-slash.svg';
import user from '../assets/icons/user.svg';
import facebook from '../assets/icons/social-facebook.svg';
import instagram from '../assets/icons/social-instagram.svg';
import tiktok from '../assets/icons/social-tiktok.svg';
import youtube from '../assets/icons/social-youtube.svg';

/** Phosphor icons and social marks from the design system (Figma: Icons page). */
const ICONS = {
  envelope,
  arrowRight,
  chat,
  check,
  close,
  caretDown,
  caretLeft,
  caretRight,
  closedCaptioning,
  cornersIn,
  cornersOut,
  globe,
  graduationCap,
  list,
  mapPin,
  paintBrush,
  pause,
  play,
  quotes,
  search,
  speakerHigh,
  speakerSlash,
  user,
  facebook,
  instagram,
  tiktok,
  youtube,
};

export type IconName = keyof typeof ICONS;

/** An icon in the current text colour, so it follows the tone of its button or link. */
export default function Icon({ name, size = 16, className = '' }: { name: IconName; size?: number; className?: string }) {
  const style = { '--icon-size': `${size}px`, '--icon-src': `url("${ICONS[name]}")` } as CSSProperties;
  return <span className={`icon ${className}`} style={style} aria-hidden />;
}
