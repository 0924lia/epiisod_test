/**
 * The room details page (version B, Figma EPIISOD 2.0: epiisod-life@epiisod-property-detail,
 * 231:20917): what each room's page shows beyond its card on the property page. The
 * Signature Studio's text is the design's; the other rooms build theirs from the room data.
 */
import type { IconName } from '../Icon';
import { ROOMS, type Room } from '../property/propertyData';
import { OFFERS, type Offer } from '../promotions-b/offerData';
import gallery1 from '../../assets/room-b/gallery-1.jpg';
import gallery2 from '../../assets/room-b/gallery-2.jpg';
import gallery3 from '../../assets/room-b/gallery-3.jpg';
import gallery4 from '../../assets/room-b/gallery-4.jpg';
import gallery5 from '../../assets/room-b/gallery-5.jpg';
import viewUrban from '../../assets/room-b/view-urban.jpg';
import viewGarden from '../../assets/room-b/view-garden.jpg';
import viewPool from '../../assets/room-b/view-pool.jpg';
import planQuad from '../../assets/room-b/plans/quad-4-bedroom-ensuite.png';
import planQuint from '../../assets/room-b/plans/quint-5-bedroom-ensuite.png';
import planSignature from '../../assets/room-b/plans/signature-studio.png';
import planSignatureFlex from '../../assets/room-b/plans/signature-studio-flex.png';
import planAspect from '../../assets/room-b/plans/aspect-studio.png';
import planAspectE from '../../assets/room-b/plans/aspect-studio-e.png';
import planEmpowered from '../../assets/room-b/plans/empowered-studio.png';
import planPremier from '../../assets/room-b/plans/premier-empowered-studio.png';

export const roomHref = (room: Room) => `/v3/home-b/locations/macquarie-park/rooms/${room.id}`;

export const findRoom = (id: string) => ROOMS.find((r) => r.id === id);

/** The floor plans turned on their side, to sit wide in the panel */
const PLANS: Record<string, string> = {
  quad: planQuad,
  quint: planQuint,
  signature: planSignature,
  'signature-flex': planSignatureFlex,
  aspect: planAspect,
  'aspect-e': planAspectE,
  'premier-empowered': planPremier,
  empowered: planEmpowered,
};
export const planOf = (room: Room) => PLANS[room.id] ?? room.floorPlan;

/** The views a room can face: the photo and line for its card, the note under the booking field */
export type ViewId = 'Urban' | 'Garden' | 'Pool' | 'City';
export const VIEWS: Record<ViewId, { title: string; description: string; note: string; image?: string }> = {
  Urban: {
    title: 'Urban view',
    description: 'Lively urban outlooks over the Sydney hub',
    note: 'Levels 1–9, outward-facing urban landscape views.',
    image: viewUrban,
  },
  Garden: {
    title: 'Garden view',
    description: 'Tranquil garden scenes with calming fountains',
    note: 'Inward-facing views over the landscaped garden and its fountains.',
    image: viewGarden,
  },
  Pool: {
    title: 'Pool view',
    description: 'Sweeping views over the central sky deck and pool',
    note: 'Overlooking the central sky deck and pool.',
    image: viewPool,
  },
  City: {
    title: 'City view',
    description: 'Upper-level outlooks across the city skyline',
    note: 'Upper levels, facing the city skyline.',
  },
};

/** The views a room offers, from "Garden / Urban / Pool / City", in the design's order */
export const viewsOf = (room: Room): ViewId[] => {
  const offered = (room.options ?? '').split('/').map((v) => v.trim());
  return (['Urban', 'Garden', 'Pool', 'City'] as ViewId[]).filter((v) => offered.includes(v));
};

export type AmenityGroup = { title: string; items: { label: string; icon: IconName }[] };

export const AMENITIES: AmenityGroup[] = [
  {
    title: 'Bedroom',
    items: [
      { label: 'Double Bed', icon: 'amenityBed' },
      { label: 'Storage', icon: 'amenityStorage' },
      { label: 'Study desk & chair', icon: 'amenityDesk' },
    ],
  },
  {
    title: 'Kitchen & Dining',
    items: [
      { label: 'Microwave', icon: 'amenityMicrowave' },
      { label: 'Fridge', icon: 'amenityFridge' },
      { label: 'Cooktop', icon: 'amenityCooktop' },
      { label: 'Range hood', icon: 'amenityRangehood' },
      { label: 'Kettle', icon: 'amenityKettle' },
      { label: 'Rice cooker', icon: 'amenityRicecooker' },
      { label: 'Toaster', icon: 'amenityToaster' },
    ],
  },
  {
    title: 'Living',
    items: [
      { label: 'Smart Television', icon: 'amenityTv' },
      { label: 'Air conditioner', icon: 'amenityAircon' },
    ],
  },
  {
    title: 'Technology & Connectivity',
    items: [
      { label: 'Wi-Fi', icon: 'amenityWifi' },
      { label: 'Smart door access', icon: 'amenityDoor' },
    ],
  },
];

type Detail = { subtitle: string; description: string; keyFeatures: string; gallery: string[] };

const SIGNATURE: Detail = {
  subtitle: 'Private studio apartment with its own kitchenette and bathroom',
  description:
    'The Signature Studio is the cornerstone of the EPIISOD collection — our most sought-after room type, offering well-planned private space with elegant simplicity. Featuring refined finishes, ample storage, and a large window, this studio flat in Macquarie Park Sydney is for those who value a space designed to support their lifestyle and academic focus.',
  keyFeatures:
    'Refined finishes and solid timber accents, ample smart under-bed and overhead storage, and large floor-to-ceiling double glazed windows.',
  gallery: [gallery1, gallery2, gallery3, gallery4, gallery5],
};

export function detailOf(room: Room): Detail {
  if (room.id === 'signature') return SIGNATURE;
  const shared = room.type === 'Shared';
  return {
    subtitle: shared ? 'Private ensuite bedroom in a shared apartment' : 'Private studio apartment with its own kitchenette and bathroom',
    description: room.description,
    // "Solid timber finishes, under-bed storage, … and study desk."
    keyFeatures: `${room.features.map((f, i) => (i ? f[0].toLowerCase() + f.slice(1) : f)).join(', ')}.`.replace(/, ([^,]*)$/, ' and $1'),
    // The room's own photo first, then the studio photos
    gallery: [room.image, gallery2, gallery3, gallery4, gallery5],
  };
}

/** The booking card's choices */
/** The lease lengths the offers are written for (epiisod.com promotions), and the short stay */
export const LEASES = ['52 weeks', '48 weeks', '44 weeks', '24 weeks'];
export const SHORT_STAY = 'Short stay (12+ weeks)';
/** Short stays are only offered on the Signature and Aspect Studios */
export const SHORT_STAY_ROOMS = ['signature', 'aspect'];
export const termsFor = (room: Room) => (SHORT_STAY_ROOMS.includes(room.id) ? [...LEASES, SHORT_STAY] : LEASES);
export const CHECK_INS = ['Jan 3, 2027', 'Feb 14, 2027', 'Mar 7, 2027', 'Jul 4, 2027'];

/** An offer as the booking panel shows it: a line under its title, and the points in its details */
export type RoomOffer = Offer & { summary: string; points: string[] };

/** Per offer, in the booking panel's order (Direct Debit first): from the live site's offer pages */
const ROOM_OFFERS: { title: string; summary: string; points: string[] }[] = [
  {
    title: 'Save 3% with Direct Debit',
    summary: 'Set up direct debit at booking',
    points: [
      '3% off your weekly rent',
      'Discounted rate is reflected on the room listing',
      'Pay your rent via Direct Debit from an Australian bank account',
    ],
  },
  {
    title: 'Save Up to $40/week on Your Commute',
    summary: 'Transport allowance for students',
    points: [
      '$20 per week for commuting 10–15 km to your institution by public transport',
      '$40 per week for commuting more than 15 km',
      'For 48- or 52-week leases, moving in before 31 March 2027',
    ],
  },
  {
    title: 'Pay in Full, Save $500',
    summary: 'On 48- and 52-week leases',
    points: [
      '$500 rebate when you pay your rent in full',
      'For a 48-week or 52-week lease',
      'For a limited time, subject to room availability',
    ],
  },
  {
    title: 'Refer a Friend - Double the Joy, $600 in Rewards!',
    summary: '$300 rent credit each',
    points: [
      '$300 rent credit for you and $300 for your friend',
      'Your friend signs a 48- or 52-week lease and is new to EPIISOD',
      'Credited once your friend moves in',
    ],
  },
  {
    title: 'Limited Time Free Weeks Offer',
    summary: 'Up to 2 weeks free rent',
    points: [
      '2 weeks free rent on a 52-week lease',
      '1 week free rent on a 48-, 44- or 24-week lease',
      'Free weeks are applied at the end of the lease term',
    ],
  },
];

export function offersFor(_room: Room): RoomOffer[] {
  return ROOM_OFFERS.map((r) => ({ ...OFFERS.find((o) => o.title === r.title)!, ...r }));
}
