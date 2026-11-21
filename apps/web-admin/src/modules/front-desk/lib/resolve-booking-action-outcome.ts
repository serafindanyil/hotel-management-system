import type { BookingAction, BookingActionOutcome, BookingStatus } from '../types/front-desk-types';

import { ApiError, isNotFoundError, NetworkError } from '@/shared/api';
import { BOOKING_STATUS_LABELS } from '@/shared/config';

import { FRONT_DESK_COPY, FRONT_DESK_ERROR_FALLBACK } from '../config/front-desk-copy';
import {
  ACTION_TARGET_STATUS,
  CONFLICT_STATUS,
  INVALID_STATE_CODE,
  STAY_REFUSAL,
} from '../config/front-desk-rules';

const STATUS_KEYS: readonly string[] = Object.keys(BOOKING_STATUS_LABELS);

const isBookingStatus = (value: string | undefined): value is BookingStatus =>
  value !== undefined && STATUS_KEYS.includes(value);

const isStayRefusal = (error: ApiError, action: BookingAction): boolean =>
  error.code === INVALID_STATE_CODE && error.currentStatus === STAY_REFUSAL[action]?.status;

const describeConflict = (error: ApiError, action: BookingAction): string => {
  if (isStayRefusal(error, action)) return STAY_REFUSAL[action]?.message ?? error.message;
  if (!isBookingStatus(error.currentStatus)) return error.message;
  return FRONT_DESK_COPY.nowStatus(BOOKING_STATUS_LABELS[error.currentStatus]);
};

const resolveApiOutcome = (error: ApiError, action: BookingAction): BookingActionOutcome => {
  if (error.status === CONFLICT_STATUS) {
    if (error.currentStatus === ACTION_TARGET_STATUS[action]) return { kind: 'done' };
    return { kind: 'changed', message: describeConflict(error, action) };
  }
  if (isNotFoundError(error)) return { kind: 'changed', message: error.message };
  return { kind: 'failed', message: error.message };
};

export const resolveBookingActionOutcome = (
  error: unknown,
  action: BookingAction,
): BookingActionOutcome => {
  if (error instanceof ApiError) return resolveApiOutcome(error, action);
  if (error instanceof NetworkError) return { kind: 'failed', message: error.message };
  return { kind: 'failed', message: FRONT_DESK_ERROR_FALLBACK };
};
