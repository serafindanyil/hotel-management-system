import type { CreateBookingRequest, QuoteLineResponse, QuoteResponse } from '@/shared/types';

type ServiceLine = QuoteLineResponse & { serviceId: string };

const isServiceLine = (line: QuoteLineResponse): line is ServiceLine =>
  line.kind === 'SERVICE' && line.serviceId !== null;

export const buildBookingRequest = (quote: QuoteResponse): CreateBookingRequest | null => {
  const roomLine = quote.lines.find(({ kind }) => kind === 'ROOM');
  if (!roomLine) return null;
  const serviceLines = quote.lines.filter(isServiceLine);
  return {
    roomId: quote.roomId,
    checkIn: quote.checkIn,
    checkOut: quote.checkOut,
    guests: quote.guests,
    serviceIds: serviceLines.map(({ serviceId }) => serviceId),
    quotedNightlyRateMinor: roomLine.unitPrice.amountMinor,
    quotedServicePrices: serviceLines.map(({ serviceId, unitPrice }) => ({
      serviceId,
      unitPriceMinor: unitPrice.amountMinor,
    })),
    quotedTotalMinor: quote.total.amountMinor,
  };
};
