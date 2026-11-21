import type { ExtendBookingTarget, ExtendRange } from '../types/extend-booking';

import { MAX_STAY_NIGHTS } from '../config/extend-booking-config';
import { addDays } from './add-days';

export const buildExtendRange = ({
  checkIn,
  checkOut,
}: Pick<ExtendBookingTarget, 'checkIn' | 'checkOut'>): ExtendRange => ({
  min: addDays(checkOut, 1),
  max: addDays(checkIn, MAX_STAY_NIGHTS),
});
