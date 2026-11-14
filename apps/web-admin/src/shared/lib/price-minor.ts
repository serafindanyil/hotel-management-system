const KOPIYKAS_PER_UAH = 100;

export const PRICE_PATTERN = /^\d+([.,]\d{1,2})?$/;

export const parsePriceMinor = (priceUah: string): number =>
  Math.round(Number(priceUah.trim().replace(',', '.')) * KOPIYKAS_PER_UAH);

export const formatPriceInput = (amountMinor: number): string =>
  String(amountMinor / KOPIYKAS_PER_UAH);
