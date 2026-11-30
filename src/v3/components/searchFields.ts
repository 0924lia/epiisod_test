/** The room search's filters (Figma: Search field), shared by the hero and the booking bar. */
export const SEARCH_FIELDS = [
  { key: 'city', label: 'City', all: 'All cities', options: ['Sydney', 'Melbourne', 'Perth', 'London'] },
  { key: 'institution', label: 'Institution', all: 'All universities', options: ['Macquarie University', 'University of Sydney', 'UCL'] },
  { key: 'room', label: 'Room types', all: 'All room types', options: ['Studio', 'Ensuite', 'Shared apartment'] },
  { key: 'price', label: 'Price range', all: 'All prices', options: ['Under $400 / week', '$400–$600 / week', 'Over $600 / week'] },
  { key: 'term', label: 'Term', all: 'All terms', options: ['Semester 1', 'Semester 2', 'Full year'] },
] as const;

export type SearchValues = Record<(typeof SEARCH_FIELDS)[number]['key'], string>;

export const EMPTY_SEARCH: SearchValues = { city: '', institution: '', room: '', price: '', term: '' };
