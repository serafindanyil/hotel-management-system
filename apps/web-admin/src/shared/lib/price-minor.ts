import { KOPIYKAS_PER_UAH } from './kopiykas-per-uah';

export const PRICE_PATTERN = /^\d+([.,]\d{1,2})?$/;

export const parsePriceMinor = (priceUah: string): number =>
  Math.round(Number(priceUah.trim().replace(',', '.')) * KOPIYKAS_PER_UAH);

export const formatPriceInput = (amountMinor: number): string =>
  String(amountMinor / KOPIYKAS_PER_UAH);
