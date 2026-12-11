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
import arrowClockwise from '../assets/icons/arrow-clockwise.svg';
import arrowCounterClockwise from '../assets/icons/arrow-counter-clockwise.svg';
import buildings from '../assets/icons/buildings.svg';
import bus from '../assets/icons/bus.svg';
import caretUp from '../assets/icons/caret-up.svg';
import crosshair from '../assets/icons/crosshair.svg';
import crown from '../assets/icons/crown.svg';
import cube from '../assets/icons/cube.svg';
import firstAid from '../assets/icons/first-aid.svg';
import forkKnife from '../assets/icons/fork-knife.svg';
import handPointing from '../assets/icons/hand-pointing.svg';
import hourglass from '../assets/icons/hourglass.svg';
import image from '../assets/icons/image.svg';
import images from '../assets/icons/images.svg';
import lightning from '../assets/icons/lightning.svg';
import listBullets from '../assets/icons/list-bullets.svg';
import mapPinLine from '../assets/icons/map-pin-line.svg';
import mapTrifold from '../assets/icons/map-trifold.svg';
import minus from '../assets/icons/minus.svg';
import money from '../assets/icons/money.svg';
import path from '../assets/icons/path.svg';
import personSimpleWalk from '../assets/icons/person-simple-walk.svg';
import playCircle from '../assets/icons/play-circle.svg';
import plus from '../assets/icons/plus.svg';
import shoppingBag from '../assets/icons/shopping-bag.svg';
import sortAscending from '../assets/icons/sort-ascending.svg';
import squaresFour from '../assets/icons/squares-four.svg';
import tour360 from '../assets/icons/tour-360.svg';
import link from '../assets/icons/link.svg';
import threads from '../assets/icons/social-threads.svg';
import x from '../assets/icons/social-x.svg';
import discord from '../assets/icons/social-discord.svg';
import sparkle from '../assets/icons/sparkle.svg';
import tag from '../assets/icons/tag.svg';
import timer from '../assets/icons/timer.svg';

// Room details (version B): the room's actions, booking fields and amenities
import floorplan from '../assets/icons/floorplan.svg';
import share from '../assets/icons/share.svg';
import seeAll from '../assets/icons/see-all.svg';
import calendar from '../assets/icons/calendar.svg';
import calendarBlank from '../assets/icons/calendar-blank.svg';
import window from '../assets/icons/window.svg';
import download from '../assets/icons/download.svg';
import expand from '../assets/icons/expand.svg';
import amenityBed from '../assets/icons/amenity-bed.svg';
import amenityStorage from '../assets/icons/amenity-storage.svg';
import amenityDesk from '../assets/icons/amenity-desk.svg';
import amenityMicrowave from '../assets/icons/amenity-microwave.svg';
import amenityFridge from '../assets/icons/amenity-fridge.svg';
import amenityCooktop from '../assets/icons/amenity-cooktop.svg';
import amenityRangehood from '../assets/icons/amenity-rangehood.svg';
import amenityKettle from '../assets/icons/amenity-kettle.svg';
import amenityRicecooker from '../assets/icons/amenity-ricecooker.svg';
import amenityToaster from '../assets/icons/amenity-toaster.svg';
import amenityTv from '../assets/icons/amenity-tv.svg';
import amenityAircon from '../assets/icons/amenity-aircon.svg';
import amenityWifi from '../assets/icons/amenity-wifi.svg';
import amenityDoor from '../assets/icons/amenity-door.svg';
import checkCircle from '../assets/icons/check-circle.svg';
import sealCheck from '../assets/icons/seal-check.svg';
import collapse from '../assets/icons/arrows-in.svg';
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
  arrowClockwise,
  arrowCounterClockwise,
  buildings,
  bus,
  caretUp,
  crosshair,
  crown,
  cube,
  firstAid,
  forkKnife,
  handPointing,
  hourglass,
  image,
  images,
  lightning,
  listBullets,
  mapPinLine,
  mapTrifold,
  minus,
  money,
  path,
  personSimpleWalk,
  playCircle,
  plus,
  shoppingBag,
  sortAscending,
  squaresFour,
  tour360,
  link,
  threads,
  x,
  discord,
  sparkle,
  tag,
  timer,
  floorplan,
  share,
  seeAll,
  calendar,
  calendarBlank,
  window,
  download,
  expand,
  amenityBed,
  amenityStorage,
  amenityDesk,
  amenityMicrowave,
  amenityFridge,
  amenityCooktop,
  amenityRangehood,
  amenityKettle,
  amenityRicecooker,
  amenityToaster,
  amenityTv,
  amenityAircon,
  amenityWifi,
  amenityDoor,
  checkCircle,
  sealCheck,
  collapse,
};

export type IconName = keyof typeof ICONS;

/** Each icon's file, for places that draw icons outside React (e.g. map markers) */
export const ICON_SRC: Record<IconName, string> = ICONS;

/** An icon in the current text colour, so it follows the tone of its button or link. */
export default function Icon({ name, size = 16, className = '' }: { name: IconName; size?: number; className?: string }) {
  const style = { '--icon-size': `${size}px`, '--icon-src': `url("${ICONS[name]}")` } as CSSProperties;
  return <span className={`icon ${className}`} style={style} aria-hidden />;
}
