/**
 * EPIISOD Macquarie Park's 360 tours (Matterport), as listed under "360 virtual tour" on the
 * live property page: each room type, then the shared spaces. roomId ties a tour to its room.
 */
export type Tour = { id: string; label: string; model: string; roomId?: string; space?: boolean };

export const TOURS: Tour[] = [
  { id: 'signature', label: 'Signature Studio', model: 'CWuJbXDzfwF', roomId: 'signature' },
  { id: 'signature-flex', label: 'Signature Studio Flex', model: '8MUjVGEnFh7', roomId: 'signature-flex' },
  { id: 'aspect', label: 'Aspect Studio', model: 'ymh7DbxKNi3', roomId: 'aspect' },
  { id: 'aspect-e', label: 'Aspect Studio E', model: '18uzPaytZHp', roomId: 'aspect-e' },
  { id: 'empowered', label: 'Empowered Studio', model: '2dAbcJxuXAr', roomId: 'empowered' },
  { id: 'quad', label: 'Quad 4 Bedroom Ensuite', model: 'qV8bSYhGsNd', roomId: 'quad' },
  // The live site links the Quint to the Quad's tour
  { id: 'quint', label: 'Quint 5 Bedroom Ensuite', model: 'qV8bSYhGsNd', roomId: 'quint' },
  { id: 'ground-floor', label: 'Ground Floor', model: 'GgEcV41P4Bw', space: true },
  { id: 'sky-wellness', label: 'Sky Wellness Centre', model: 'eQVnUCNHESx', space: true },
  { id: 'private-dining', label: 'Private Dining', model: '7jHJ3fnbUVr', space: true },
  { id: 'study-room', label: 'Study Room', model: 'znvvtzeNRxR', space: true },
  { id: 'meeting-room', label: 'Meeting Room', model: 'vELiCGPZYAu', space: true },
];

/** The embed: starts straight away, without Matterport's own title card */
export const tourSrc = (t: Tour) => `https://my.matterport.com/show/?m=${t.model}&play=1&qs=1&brand=0&title=0`;

export const tourForRoom = (roomId: string) => TOURS.find((t) => t.roomId === roomId);
