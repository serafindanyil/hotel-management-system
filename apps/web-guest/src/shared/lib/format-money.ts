export const KOPIYKAS_PER_UAH = 100;
export const toMinor = (uah: number): number => uah * KOPIYKAS_PER_UAH;

const NBSP = ' ';
const CURRENCY_CODE = 'UAH';
const THOUSANDS_PATTERN = /\B(?=(\d{3})+(?!\d))/g;
const KOPIYKAS_DIGITS = 2;

const groupThousands = (whole: number): string => String(whole).replace(THOUSANDS_PATTERN, NBSP);

const formatKopiykas = (kopiykas: number): string =>
  kopiykas === 0 ? '' : `.${String(kopiykas).padStart(KOPIYKAS_DIGITS, '0')}`;

export const formatMoney = (amountMinor: number): string => {
  const sign = amountMinor < 0 ? '-' : '';
  const absolute = Math.abs(amountMinor);
  const whole = Math.trunc(absolute / KOPIYKAS_PER_UAH);
  const kopiykas = absolute % KOPIYKAS_PER_UAH;
  return `${sign}${groupThousands(whole)}${formatKopiykas(kopiykas)}${NBSP}${CURRENCY_CODE}`;
};
