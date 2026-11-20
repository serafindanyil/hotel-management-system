import type { CancelFailure } from '../types/cancel-booking';

import {
  isConflictError,
  isRuleViolatedError,
  isUnauthorizedError,
  readErrorMessage,
} from '@/shared/api';

import {
  CANCELLED_STATUS,
  FALLBACK_ERROR_MESSAGE,
  INVALID_BOOKING_STATE_CODE,
} from '../config/cancel-booking-config';

const ALREADY_CANCELLED: CancelFailure = { kind: 'alreadyCancelled' };
const SIGN_IN: CancelFailure = { kind: 'signIn' };

const isAlreadyCancelledError = (error: unknown): boolean =>
  isConflictError(error) &&
  error.code === INVALID_BOOKING_STATE_CODE &&
  error.currentStatus === CANCELLED_STATUS;

export const resolveCancelFailure = (error: unknown): CancelFailure => {
  if (isAlreadyCancelledError(error)) return ALREADY_CANCELLED;
  if (isUnauthorizedError(error)) return SIGN_IN;
  const message = readErrorMessage(error, FALLBACK_ERROR_MESSAGE);
  if (isConflictError(error) || isRuleViolatedError(error)) return { kind: 'refused', message };
  return { kind: 'retry', message };
};
