export class BonusEntryResponse {
  bookingId: string;

  // YYYY-MM-DD
  checkIn: string;

  // YYYY-MM-DD
  checkOut: string;

  points: number;

  // ISO 8601 instant, UTC.
  creditedAt: string;
}

export class BonusResponse {
  balance: number;

  // Newest credit first.
  entries: BonusEntryResponse[];
}
