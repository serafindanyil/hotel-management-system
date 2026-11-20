import type { FrontDeskBooking } from '../types/front-desk-types';

import { FRONT_DESK_COPY } from '../config/front-desk-copy';

export const buildBookingSummary = (booking: FrontDeskBooking): string =>
  FRONT_DESK_COPY.summary({
    roomNumber: booking.room.number,
    checkIn: booking.checkIn,
    checkOut: booking.checkOut,
    guest: booking.guestEmail ?? FRONT_DESK_COPY.noGuest,
  });
