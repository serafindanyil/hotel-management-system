import type { Money } from '../../../shared/money.js';
import type { ServiceUnit } from '../domain/service-pricing.js';

export type QuoteLineView = {
  kind: 'ROOM' | 'SERVICE';
  serviceId: string | null;
  name: string;
  unit: ServiceUnit;
  quantity: number;
  unitPrice: Money;
  amount: Money;
};

export type QuoteView = {
  roomId: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  lines: QuoteLineView[];
  total: Money;
};
