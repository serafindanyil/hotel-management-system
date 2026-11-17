import type { StayPeriod } from '../domain/stay-period.js';

export abstract class AvailabilityQuery {
  // Rooms with a booking that holds at least one night of the stay.
  abstract bookedRoomIds(stay: StayPeriod): Promise<string[]>;
}
