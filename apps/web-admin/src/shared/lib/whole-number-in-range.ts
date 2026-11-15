import { WHOLE_NUMBER_PATTERN } from './whole-number-pattern';

type WholeNumberRange = { min: number; max: number };

export const isWholeNumberInRange = (value: string, { min, max }: WholeNumberRange): boolean => {
  if (!WHOLE_NUMBER_PATTERN.test(value)) return false;
  const number = Number(value);
  return number >= min && number <= max;
};
