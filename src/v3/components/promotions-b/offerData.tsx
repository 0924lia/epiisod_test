import type { ReactNode } from 'react';
import commute from '../../assets/promotions-b/offer-1.jpg';
import directDebit from '../../assets/promotions-b/offer-2.jpg';
import freeWeeks from '../../assets/promotions-b/offer-3.jpg';
import payInFull from '../../assets/promotions-b/offer-4.jpg';
import shortStay from '../../assets/promotions-b/offer-5.jpg';
import referral from '../../assets/promotions-b/offer-6.jpg';
import featuredPhoto from '../../assets/promotions-b/featured.jpg';
import type { IconName } from '../Icon';

/** The kinds of offer, each with its Pill tone and icon */
export const KIND = {
  exclusive: { label: 'Exclusive offer', icon: 'sparkle', tone: 'brand' },
  directDebit: { label: 'Direct debit offer', icon: 'tag', tone: 'accent' },
  limited: { label: 'Limited time offer', icon: 'timer', tone: 'outline' },
} satisfies Record<string, { label: string; icon: IconName; tone: string }>;

export type Offer = {
  kind: keyof typeof KIND;
  title: string;
  description: ReactNode;
  image: string;
  position?: string;
  /** The photo for the hero, when it's the featured offer (486 × 360 there) */
  featuredImage?: string;
};

/** As in Figma, in its order */
export const OFFERS: Offer[] = [
  {
    kind: 'exclusive',
    title: 'Save Up to $40/week on Your Commute',
    description: 'Transport Allowance for Students - making your student life easier and more accessible.',
    image: commute,
    position: 'center 24.94%',
  },
  {
    kind: 'directDebit',
    title: 'Save 3% with Direct Debit',
    description:
      'Pay your rent by Direct Debit from an Australian bank account and enjoy 3% off the standard weekly rent throughout your tenancy.',
    image: directDebit,
  },
  {
    kind: 'limited',
    title: 'Limited Time Free Weeks Offer',
    featuredImage: featuredPhoto,
    description: 'Receive 2 weeks free rent for a 52-week lease, 1 week free rent for a 48-week lease/44-week/24-week lease',
    image: freeWeeks,
  },
  {
    kind: 'exclusive',
    title: 'Pay in Full, Save $500',
    description: (
      <>
        Secure your room for a 48-week or 52-week lease and enjoy a <strong>$500 rebate</strong> when you pay your rent in full.
      </>
    ),
    image: payInFull,
    position: 'center 27.34%',
  },
  {
    kind: 'limited',
    title: 'Flexible Short Stay from 12 Weeks To Fit Your Needs',
    description: 'Flexible contract dates are applicable to room types: Signature Studio and Aspect Studio',
    image: shortStay,
    position: 'center 32.82%',
  },
  {
    kind: 'exclusive',
    title: 'Refer a Friend - Double the Joy, $600 in Rewards!',
    description: 'Refer a friend to EPIISOD and you’ll both receive a $300 rent credit once they move in.',
    image: referral,
  },
];

/** The offer shown in the hero, if any; without one the hero shows its photo and intro instead */
export const FEATURED_OFFER: Offer | undefined = OFFERS.find((o) => o.title === 'Limited Time Free Weeks Offer');

/**
 * The featured offer for this visit: FEATURED_OFFER, unless the address says otherwise, to
 * compare the two heroes while reviewing. ?featured=off shows the hero without one;
 * ?featured=1 … 6 features that offer (in the grid's order).
 */
export function featuredOffer(): Offer | undefined {
  const pick = new URLSearchParams(window.location.search).get('featured');
  if (pick === null) return FEATURED_OFFER;
  if (pick === 'off' || pick === 'none') return undefined;
  return OFFERS[Number(pick) - 1] ?? FEATURED_OFFER;
}

/** An offer's address: its title, lower case, with hyphens */
export function offerSlug(offer: Offer) {
  return offer.title
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/\$/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export const offerHref = (offer: Offer) => `/v3/home-b/promotions/${offerSlug(offer)}`;

export const findOffer = (slug: string) => OFFERS.find((o) => offerSlug(o) === slug);
