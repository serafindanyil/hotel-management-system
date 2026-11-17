import type { Money } from '../../../shared/money.js';

export type ServiceUnitView = 'PER_NIGHT' | 'PER_STAY';

export type QuoteLineView = {
  kind: 'ROOM' | 'SERVICE';
  serviceId: string | null;
  name: string;
  unit: ServiceUnitView;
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
