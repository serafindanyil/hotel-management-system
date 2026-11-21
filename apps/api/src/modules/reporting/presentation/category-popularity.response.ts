import type { RoomCategory } from '../../catalog/index.js';

export class CategoryPopularityResponse {
  category: RoomCategory;

  // Bookings checking in within the range.
  bookings: number;

  // Nights of those bookings.
  nights: number;
}
