import type { StayQuote } from '@/entities/booking';

import { BOOKING_COPY, formatNightCount } from '@/entities/booking';
import { formatMoney } from '@/shared/lib';

import { BOOKING_PANEL_COPY } from '../config/booking-panel-copy';

type MobileBarTexts = { price: string; caption: string };

const buildQuoteCaption = (quote: StayQuote, hasExtras: boolean): string => {
  const nights = formatNightCount(quote.nights);
  return hasExtras ? `${nights}${BOOKING_COPY.nightsSeparator}${BOOKING_PANEL_COPY.mobileInclExtras}` : nights;
};

export const buildMobileBarTexts = (
  quote: StayQuote | null,
  nightlyPriceMinor: number,
  hasExtras: boolean,
): MobileBarTexts =>
  quote
    ? { price: formatMoney(quote.totalMinor), caption: buildQuoteCaption(quote, hasExtras) }
    : {
        price: `${BOOKING_PANEL_COPY.mobileFromPrefix} ${formatMoney(nightlyPriceMinor)} ${BOOKING_PANEL_COPY.perNight}`,
        caption: '',
      };
