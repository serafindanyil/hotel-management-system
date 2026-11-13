export const AMENITIES = [
  'WIFI',
  'AIR_CONDITIONING',
  'TV',
  'MINIBAR',
  'BALCONY',
  'SAFE',
  'KETTLE',
  'BATHTUB',
] as const;

export type Amenity = (typeof AMENITIES)[number];
