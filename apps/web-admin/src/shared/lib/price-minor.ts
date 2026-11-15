import { KOPIYKAS_PER_UAH } from './kopiykas-per-uah';

export const PRICE_PATTERN = /^\d+([.,]\d{1,2})?$/;

const MAX_PRICE_MINOR = 10_000_000;

export const parsePriceMinor = (priceUah: string): number =>
  Math.round(Number(priceUah.trim().replace(',', '.')) * KOPIYKAS_PER_UAH);

export const isPriceInRange = (priceUah: string): boolean => {
  const priceMinor = parsePriceMinor(priceUah);
  return priceMinor >= 1 && priceMinor <= MAX_PRICE_MINOR;
};

export const formatPriceInput = (amountMinor: number): string =>
  String(amountMinor / KOPIYKAS_PER_UAH);
