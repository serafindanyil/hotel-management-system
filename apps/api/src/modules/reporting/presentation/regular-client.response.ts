import { MoneyResponse } from '../../../infrastructure/http/money.response.js';

export class RegularClientResponse {
  guestId: string;

  // The display name, or the email when the guest has none.
  name: string;

  email: string | null;

  // Checked-out bookings.
  stays: number;

  // Booked nights of those bookings.
  nights: number;

  totalSpent: MoneyResponse;

  // The guest's whole bonus balance.
  bonusPoints: number;

  // YYYY-MM-DD, in the hotel time zone.
  lastStayDate: string;
}
