/**
 * EPIISOD Macquarie Park: the content of its property page (Figma EPIISOD 2.0,
 * epiisod-locations-macquarie-park, 70:7580). Room prices and promotions are the design's;
 * sizes and descriptions are from the live site; the amenities' 3D camera views and parts
 * are from the earlier prototype's building viewer.
 */
import type { IconName } from '../Icon';
import hero from '../../assets/property/hero.jpg';
import lobby from '../../assets/property/amenity-lobby.jpg';
import cafe from '../../assets/property/amenity-cafe.jpg';
import secure from '../../assets/property/amenity-secure.jpg';
import amenity01 from '../../assets/property/amenity-01.jpg';
import amenity02 from '../../assets/property/amenity-02.jpg';
import amenity07 from '../../assets/property/amenity-07.jpg';
import sunLounges from '../../assets/property/amenity-sun-lounges.jpg';
import courtyard from '../../assets/property/amenity-courtyard.jpg';
import roomQuad from '../../assets/property/rooms/quad.jpg';
import roomSignature from '../../assets/property/rooms/signature.jpg';
import roomSignatureFlex from '../../assets/property/rooms/signature-flex.jpg';
import roomAspect from '../../assets/property/rooms/aspect.jpg';
import roomAspectE from '../../assets/property/rooms/aspect-e.jpg';
import roomPremier from '../../assets/property/rooms/premier.jpg';
import roomEmpowered from '../../assets/property/rooms/empowered.jpg';
import planQuad from '../../assets/property/floor-plans/quad-4-bedroom-ensuite.png';
import planQuint from '../../assets/property/floor-plans/quint-5-bedroom-ensuite.png';
import planSignature from '../../assets/property/floor-plans/signature-studio.png';
import planSignatureFlex from '../../assets/property/floor-plans/signature-studio-flex.png';
import planAspect from '../../assets/property/floor-plans/aspect-studio.png';
import planAspectE from '../../assets/property/floor-plans/aspect-studio-e.png';
import planEmpowered from '../../assets/property/floor-plans/empowered-studio.png';
import planPremier from '../../assets/property/floor-plans/premier-empowered-studio.png';
import promoShortStay from '../../assets/property/promos/promo-short-stay.jpg';
import promoRefer from '../../assets/property/promos/promo-refer.jpg';
import promoPayFull from '../../assets/property/promos/promo-pay-full.jpg';
import promoFreeWeeks from '../../assets/property/promos/promo-free-weeks.jpg';
import promoCommute from '../../assets/property/promos/promo-commute.jpg';

export const PROPERTY = {
  brand: 'EPIISOD',
  place: 'Macquarie Park',
  country: 'Australia',
  city: 'Sydney',
  street: '17 Lachlan Ave, Macquarie Park NSW 2113',
  address: 'EPIISOD Macquarie Park, 17 Lachlan Ave, Macquarie Park NSW 2113',
  center: { lat: -33.77917242506175, lng: 151.11718975214868 },
  hero,
  currency: 'AU$',
  /** The property's immersive experience (from the earlier prototype) */
  experience: 'https://era-test-two.vercel.app/locations/macquarie-park/experience',
};

/* ---------- Rooms ---------- */

export type RoomType = 'Studio' | 'Shared';

export type Room = {
  id: string;
  type: RoomType;
  /** The eyebrow above the name */
  category: string;
  name: string;
  image: string;
  floorPlan: string;
  /** Weekly price per person (the sale price when discounted) */
  price: number;
  /** The standard price, struck through, when the room is discounted */
  was?: number;
  tag?: { label: string; icon: IconName };
  /** View choices, e.g. "Garden / Urban / Pool / City" */
  options?: string;
  /** Room size, for the list view */
  size: string;
  description: string;
  /** Short feature pills for the list view */
  features: string[];
  available: boolean;
};

const OFFER = { label: 'Exclusive offer', icon: 'lightning' as const };

export const ROOMS: Room[] = [
  {
    id: 'quad',
    type: 'Shared',
    category: 'Shared apartment',
    name: 'Quad 4 Bedroom Ensuite',
    image: roomQuad,
    floorPlan: planQuad,
    price: 627,
    was: 646.39,
    tag: OFFER,
    options: 'Garden / Urban / Pool / City',
    size: '11.8 sqm',
    description:
      'Four private ensuite bedrooms around a shared kitchen and living area, a short walk from Macquarie University and the metro.',
    features: ['Solid timber finishes', 'Under-bed storage', 'Floor-to-ceiling windows', 'Study desk'],
    available: true,
  },
  {
    id: 'quint',
    type: 'Shared',
    category: 'Shared apartment',
    name: 'Quad 5 Bedroom Ensuite',
    image: roomQuad,
    floorPlan: planQuint,
    price: 627,
    was: 646.39,
    tag: OFFER,
    options: 'Garden / Urban / Pool / City',
    size: '11.8 sqm',
    description:
      'Five private ensuite bedrooms around a generous kitchen and living hall, made for sharing meals and meeting people.',
    features: ['Five ensuite bedrooms', 'Shared living hall', 'Floor-to-ceiling windows', 'Study desk'],
    available: true,
  },
  {
    id: 'signature',
    type: 'Studio',
    category: 'Studio',
    name: 'Signature Studio',
    image: roomSignature,
    floorPlan: planSignature,
    price: 740,
    options: 'Garden / Urban / Pool / City',
    size: '15.8 sqm',
    description:
      'Our most sought-after room: a well-planned private studio with refined finishes, ample storage and a large window.',
    features: ['Solid timber finishes', 'Under-bed storage', 'Large window', 'Study desk'],
    available: true,
  },
  {
    id: 'signature-flex',
    type: 'Studio',
    category: 'Studio',
    name: 'Signature Studio Flex',
    image: roomSignatureFlex,
    floorPlan: planSignatureFlex,
    price: 742,
    size: '15.5 sqm',
    description:
      'A take on the Signature Studio with a more traditional square layout, leaving you room to style it your own way.',
    features: ['Square layout', 'Flexible space', 'Large window', 'Study desk'],
    available: true,
  },
  {
    id: 'aspect',
    type: 'Studio',
    category: 'Studio',
    name: 'Aspect Studio',
    image: roomAspect,
    floorPlan: planAspect,
    price: 745,
    options: 'Garden / Urban / Pool / City',
    size: '18.0 sqm',
    description:
      'On the corners of each floor, with natural light on two sides, cross-ventilation and a little more space.',
    features: ['Corner position', 'Cross-ventilation', 'Under-bed storage', 'Study desk'],
    available: true,
  },
  {
    id: 'aspect-e',
    type: 'Studio',
    category: 'Studio',
    name: 'Aspect Studio E',
    image: roomAspectE,
    floorPlan: planAspectE,
    price: 857,
    options: 'Garden / Pool',
    size: '20.5 sqm',
    description:
      'Modern and inclusive, with generous circulation space and an accessible ensuite: a personal retreat to settle into.',
    features: ['Inclusive design', 'Accessible ensuite', 'Large window', 'Study desk'],
    available: true,
  },
  {
    id: 'premier-empowered',
    type: 'Studio',
    category: 'Studio',
    name: 'Premier Empowered Studio',
    image: roomPremier,
    floorPlan: planPremier,
    price: 893,
    size: '31.1 sqm',
    description:
      'Our most expansive layout, with bespoke furnishings, exceptional finishes and a larger bathroom with accessibility aids.',
    features: ['Most expansive layout', 'Bespoke furnishings', 'Larger bathroom', 'Study desk'],
    available: true,
  },
  {
    id: 'empowered',
    type: 'Studio',
    category: 'Studio',
    name: 'Empowered Studio',
    image: roomEmpowered,
    floorPlan: planEmpowered,
    price: 908,
    size: '25.6 sqm',
    description:
      'One of our widest floor plans, with enabled accessibility throughout and calm, inward garden views.',
    features: ['Wide floor plan', 'Accessible throughout', 'Garden views', 'Study desk'],
    available: true,
  },
];

/* ---------- Amenities (list, photos and the 3D facade) ---------- */

/** A camera position around the building: where it looks, from which side and how far. */
export type View = { target: [number, number, number]; azimuth: number; elevation: number; distance: number };

export type Amenity = {
  title: string;
  text: string;
  image: string;
  /** The model's parts it lights up (matched on their names) */
  parts: string[];
  view: View;
  /** Where its callout's leader line points, in the model's space */
  anchor: [number, number, number];
};

/** The whole building, before an amenity is chosen (and from "View Facade") */
export const FACADE: { parts: string[]; view: View } = {
  parts: [''],
  view: { target: [0, 17, 0], azimuth: 32, elevation: 24, distance: 1 },
};

export const AMENITY_GROUPS: { name: string; items: Amenity[] }[] = [
  {
    name: 'Arrive',
    items: [
      {
        title: 'Reception 24/7',
        text: 'A friendly team on hand day and night, whenever you need us.',
        image: lobby,
        parts: ['Glazed connecting wing', 'Forecourt'],
        view: { target: [0, 8, 4], azimuth: 12, elevation: 14, distance: 0.62 },
        anchor: [0, 2, 6],
      },
      {
        title: 'Secure building',
        text: 'Keyless entry and 24/7 security, so you can feel at home.',
        image: amenity01,
        parts: ['South wing', 'North wing'],
        view: { target: [0, 16, 0], azimuth: -38, elevation: 20, distance: 0.82 },
        anchor: [-17.4, 3, -9],
      },
    ],
  },
  {
    name: 'Connect',
    items: [
      {
        title: 'Onsite Cafe',
        text: 'Coffee and a bite downstairs, made just for residents.',
        image: cafe,
        parts: ['Glazed connecting wing'],
        view: { target: [0, 8, 0], azimuth: -16, elevation: 12, distance: 0.58 },
        anchor: [0, 3, 0],
      },
      {
        title: 'Courtyard Gardens',
        text: 'Open courtyard space for dinners, events and meeting people.',
        image: courtyard,
        parts: ['courtyard gardens'],
        view: { target: [0, 12, 0], azimuth: 48, elevation: 30, distance: 0.84 },
        anchor: [0, 2.8, 12],
      },
    ],
  },
  {
    name: 'Unwind',
    items: [
      {
        title: 'Pool Entrance',
        text: 'A timber deck and checkerboard pool, high above the city.',
        image: amenity02,
        parts: ['Pool terrace / timber deck'],
        view: { target: [-2, 24, 0], azimuth: 24, elevation: 36, distance: 0.46 },
        anchor: [-3.4, 24.6, -3.1],
      },
      {
        title: 'Sun Lounges & Pergolas',
        text: 'Shaded corners and loungers for long afternoons outside.',
        image: sunLounges,
        parts: ['Pool terrace / sun lounges'],
        view: { target: [0, 25, 2], azimuth: -28, elevation: 30, distance: 0.42 },
        anchor: [0, 25.8, 5.4],
      },
      {
        title: 'Zen Gardens',
        text: 'Planted courtyards on both sides of the building to slow down in.',
        image: amenity07,
        parts: ['courtyard gardens'],
        view: { target: [0, 2, 0], azimuth: 8, elevation: 42, distance: 0.7 },
        anchor: [0, 2.8, -12],
      },
    ],
  },
  {
    name: 'Built to last',
    items: [
      {
        title: 'Solar Roof',
        text: 'Photovoltaic roof panels help power the building.',
        image: secure,
        parts: ['Photovoltaic glass', 'roof / plant'],
        view: { target: [-4, 34, 0], azimuth: 30, elevation: 52, distance: 0.62 },
        anchor: [-20.3, 35.4, -0.4],
      },
    ],
  },
];


/* ---------- Promotions ---------- */

export const PROMOS = [
  {
    title: 'Flexible Short Stay from 12 Weeks To Fit Your Needs',
    text: 'Flexible options to suit your plans. Click to learn more',
    image: promoShortStay,
  },
  { title: 'Refer a Friend - Double the Joy, $600 in Rewards!', text: 'Double the Joy, $600 in Rewards!', image: promoRefer },
  { title: 'Pay in Full, Save $500', text: 'Pay in Full, Save $500 — Your Best Start to Student Living', image: promoPayFull },
  { title: 'Limited Time Free Weeks Offer', text: 'Get up to 2 weeks free for 52-week contracts!', image: promoFreeWeeks },
  {
    title: 'Save Up to $40/week on Your Commute',
    text: 'Up to $40/week transportation allowance (T&C apply)',
    image: promoCommute,
  },
];

/* ---------- Places on the map ---------- */

export type PlaceCategory = 'transport' | 'schools' | 'food' | 'shopping' | 'medical' | 'banks' | 'telcos' | 'landmarks';

export const CATEGORIES: { id: PlaceCategory; label: string; icon: IconName }[] = [
  { id: 'transport', label: 'Transportation', icon: 'bus' },
  { id: 'schools', label: 'Schools', icon: 'graduationCap' },
  { id: 'food', label: 'Food', icon: 'forkKnife' },
  { id: 'shopping', label: 'Shopping', icon: 'shoppingBag' },
  { id: 'medical', label: 'Medical', icon: 'firstAid' },
  { id: 'banks', label: 'Banks', icon: 'money' },
  { id: 'telcos', label: 'Telcos & Post', icon: 'buildings' },
  { id: 'landmarks', label: 'Landmarks', icon: 'mapPinLine' },
];
