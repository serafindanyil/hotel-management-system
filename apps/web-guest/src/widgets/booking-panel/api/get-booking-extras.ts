import type { BookingExtraOption } from '../types/booking-panel-view';

import { BOOKING_EXTRAS_MOCK } from './mock-data';

export const getBookingExtras = (): readonly BookingExtraOption[] => BOOKING_EXTRAS_MOCK;
