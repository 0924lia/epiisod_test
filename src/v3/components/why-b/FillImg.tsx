import type { CSSProperties } from 'react';

/** A photo's placement in its card as in Figma, in percent: width, height, left, top */
export type Crop = [w: number, h: number, l: number, t: number];

/** A photo filling its card: cover, or placed exactly as in Figma when it's cropped in. */
export default function FillImg({ src, crop, position }: { src: string; crop?: Crop; position?: string }) {
  const style = crop
    ? ({ '--w': `${crop[0]}%`, '--h': `${crop[1]}%`, '--l': `${crop[2]}%`, '--t': `${crop[3]}%` } as CSSProperties)
    : { objectPosition: position };
  return <img className={`v3-fill-img${crop ? ' is-cropped' : ''}`} src={src} alt="" loading="lazy" draggable={false} style={style} />;
}
