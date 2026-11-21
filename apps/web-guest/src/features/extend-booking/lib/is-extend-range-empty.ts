import type { ExtendRange } from '../types/extend-booking';

export const isExtendRangeEmpty = ({ min, max }: ExtendRange): boolean => min > max;
