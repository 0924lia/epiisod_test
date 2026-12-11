import { createContext, useContext } from 'react';

/**
 * Which version of the property page this is: 'a' at /v3/locations/…, 'b' (the one that
 * goes with /v3/home-b) with serif headings and a few lighter controls. The page sets it
 * once; each section reads it rather than taking a prop.
 */
export const PropertyVariant = createContext<'a' | 'b'>('a');

export const useVersionB = () => useContext(PropertyVariant) === 'b';
