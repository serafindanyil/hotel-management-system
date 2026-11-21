import type { ExtendFailure } from '../types/extend-booking';

import {
  isConflictError,
  isRuleViolatedError,
  isUnauthorizedError,
  readErrorMessage,
} from '@/shared/api';

import { INVALID_BOOKING_STATE_CODE, ROOM_UNAVAILABLE_CODE } from '../config/extend-booking-config';
import { EXTEND_BOOKING_COPY as COPY } from '../config/extend-booking-copy';

const SIGN_IN: ExtendFailure = { kind: 'signIn' };
const CLOSED: ExtendFailure = { kind: 'closed' };
const TAKEN: ExtendFailure = { kind: 'taken' };

export const resolveExtendFailure = (error: unknown): ExtendFailure => {
  if (isUnauthorizedError(error)) return SIGN_IN;
  if (isConflictError(error) && error.code === INVALID_BOOKING_STATE_CODE) return CLOSED;
  if (isConflictError(error) && error.code === ROOM_UNAVAILABLE_CODE) return TAKEN;
  const message = readErrorMessage(error, COPY.fallbackError);
  if (isRuleViolatedError(error)) return { kind: 'refused', message };
  return { kind: 'retry', message };
};
