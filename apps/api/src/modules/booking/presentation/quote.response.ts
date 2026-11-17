import { MoneyResponse } from '../../../infrastructure/http/money.response.js';

export class QuoteLineResponse {
  kind: 'ROOM' | 'SERVICE';

  // Null on the room line.
  serviceId: string | null;

  name: string;

  unit: 'PER_NIGHT' | 'PER_STAY';

  quantity: number;

  unitPrice: MoneyResponse;

  amount: MoneyResponse;
}

export class QuoteResponse {
  roomId: string;

  checkIn: string;

  checkOut: string;

  nights: number;

  guests: number;

  // The room line first, then the services in the order requested.
  lines: QuoteLineResponse[];

  total: MoneyResponse;
}
