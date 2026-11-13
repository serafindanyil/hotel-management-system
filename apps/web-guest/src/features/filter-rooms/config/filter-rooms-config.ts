export const QUERY_PARAMS = {
  category: 'category',
  minPrice: 'minPrice',
  maxPrice: 'maxPrice',
  guests: 'guests',
  amenities: 'amenities',
} as const;

export const AMENITIES_SEPARATOR = ',';
export const ENCODED_AMENITIES_SEPARATOR = '%2C';
export const KOPIYKAS_PER_UAH = 100;
export const MAX_PRICE_UAH = 100_000;
export const MIN_GUESTS = 1;
export const MAX_GUESTS = 10;
export const NO_GUESTS_FILTER = 0;
export const INTEGER_PATTERN = /^\d+$/;
