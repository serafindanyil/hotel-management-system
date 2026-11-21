import type { ExtendFailure, ExtendNotice } from '../types/extend-booking';

import { EXTEND_BOOKING_COPY as COPY } from '../config/extend-booking-copy';

export const toExtendNotice = (failure: ExtendFailure): ExtendNotice | null => {
  if (failure.kind === 'taken') return { message: COPY.roomTaken, canRetry: false };
  if (failure.kind === 'refused') return { message: failure.message, canRetry: false };
  if (failure.kind === 'retry') return { message: failure.message, canRetry: true };
  return null;
};
