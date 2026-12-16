/**
 * EPIISOD Macquarie Park's photo gallery, from the live site's "See all photos"
 * (epiisod.com/en-au/sydney/epiisod-macquarie-park), with its captions.
 */
const files = import.meta.glob<string>('../../assets/property/gallery/*.webp', { eager: true, import: 'default' });
const src = (name: string) => files[`../../assets/property/gallery/${name}.webp`];

const PHOTOS: [string, string][] = [
  ['facade', 'Facade'],
  ['lachlan-entrance-1', 'Lachlan Entrance'],
  ['herring-entrance-1', 'Herring Entrance'],
  ['herring-entrance-2', 'Herring Entrance'],
  ['communal-lounge-1', 'Communal Lounge'],
  ['communal-lounge-2', 'Communal Lounge'],
  ['communal-lounge-3', 'Communal Lounge'],
  ['communal-lounge-4', 'Communal Lounge'],
  ['cinema-room', 'Cinema Room'],
  ['study-room-1', 'Study Room'],
  ['study-room-2', 'Study Room'],
  ['study-room-3', 'Study Room'],
  ['fitness-centre-1', 'Fitness Centre'],
  ['fitness-centre-2', 'Fitness Centre'],
  ['fitness-centre-3', 'Fitness Centre'],
  ['yoga-room-1', 'Yoga Room'],
  ['yoga-room-2', 'Yoga Room'],
  ['yoga-room-3', 'Yoga Room'],
  ['swimming-pool-1', 'Swimming Pool'],
  ['swimming-pool-2', 'Swimming Pool'],
  ['bbq', 'BBQ'],
  ['e-bike', 'E-Bike'],
  ['bicycle-storage', 'Bicycle Storage'],
  ['carpark', 'Carpark'],
];

export const GALLERY = PHOTOS.map(([file, caption]) => ({ src: src(file), caption }));
