import type { QuoteResponse } from '@/shared/types';

import { BOOKING_COPY, formatNightCount } from '@/entities/booking';
import { formatMoney } from '@/shared/lib';

import { BOOKING_PANEL_COPY } from '../config/booking-panel-copy';

type MobileBarTexts = { price: string; caption: string };

const buildQuoteCaption = ({ nights }: QuoteResponse, hasExtras: boolean): string => {
  const nightCount = formatNightCount(nights);
  return hasExtras
    ? `${nightCount}${BOOKING_COPY.nightsSeparator}${BOOKING_PANEL_COPY.mobileInclExtras}`
    : nightCount;
};

export const buildMobileBarTexts = (
  quote: QuoteResponse | null,
  nightlyPriceMinor: number,
  hasExtras: boolean,
): MobileBarTexts =>
  quote
    ? { price: formatMoney(quote.total.amountMinor), caption: buildQuoteCaption(quote, hasExtras) }
    : {
        price: `${BOOKING_PANEL_COPY.mobileFromPrefix} ${formatMoney(nightlyPriceMinor)} ${BOOKING_PANEL_COPY.perNight}`,
        caption: '',
      };
