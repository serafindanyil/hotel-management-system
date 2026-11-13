import type { RoomFilters } from '../types/room-filters';

type PriceBounds = Pick<RoomFilters, 'minPrice' | 'maxPrice'>;

export const isPriceRangeInverted = ({ minPrice, maxPrice }: PriceBounds): boolean =>
  minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice;

export const getEffectiveFilters = (filters: RoomFilters): RoomFilters =>
  isPriceRangeInverted(filters)
    ? { ...filters, minPrice: undefined, maxPrice: undefined }
    : filters;
