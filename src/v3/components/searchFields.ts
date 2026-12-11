/** The room search's filters (Figma: Search field), shared by the hero and the booking bar. */
export const SEARCH_FIELDS = [
  { key: 'city', label: 'City', all: 'All cities', options: ['Sydney', 'Melbourne'] },
  {
    key: 'institution',
    label: 'Institution',
    all: 'All universities',
    // As listed in epiisod.com's hero search (en-au), in its spelling, A–Z
    options: [
      'Australian Catholic University',
      'Carnegie Melon University',
      'Deakin University',
      'Eynesbury College',
      'Federation University',
      'Flinders University',
      'ICHM Kaplan Professional',
      'La Trobe University',
      'Le Cordon Bleu',
      'Macquarie University',
      'Monash University',
      'RMIT University',
      'Swinburne University',
      'TAFE',
      'The University of New South Wales',
      'The University of Sydney',
      'Torrens University',
      'Torrens University Australia',
      'University of Adelaide',
      'University of Australia',
      'University of Melbourne',
      'University of South Australia',
      'University of Sydney',
      'University of Technology Sydney',
      'UNSW Sydney',
      'Victoria University',
      'Western Sydney University',
    ],
  },
  { key: 'room', label: 'Room types', all: 'All room types', options: ['Studio', 'Shared apartment'] },
  { key: 'price', label: 'Price range', all: 'All prices', options: ['Under $400 / week', '$400–$600 / week', 'Over $600 / week'] },
  {
    key: 'term',
    label: 'Term',
    all: 'All terms',
    // As listed in epiisod.com's hero search (en-au), in its order and spelling
    options: [
      'AY 2027 52 Weeks Lease',
      'AY 2027 48 Weeks Lease',
      'AY 2027 44 Weeks Lease',
      'AY 2027 26 Weeks Lease',
      { value: 'AY 2026 52 Weeks Lease', label: 'AY 2026 52 Weeks Lease', divider: true },
      'AY 2026 48 Weeks Lease',
      'AY 2026 44 Weeks Lease',
      'AY 2026 24 Weeks Lease',
      {
        value: 'Short Stay - Min 12 weeks, move out by 12th Feb 2027',
        label: 'Short Stay - Min 12 weeks, move out by 12th Feb 2027',
        divider: true,
      },
    ],
  },
] as const;

export type SearchValues = Record<(typeof SEARCH_FIELDS)[number]['key'], string>;

export const EMPTY_SEARCH: SearchValues = { city: '', institution: '', room: '', price: '', term: '' };
