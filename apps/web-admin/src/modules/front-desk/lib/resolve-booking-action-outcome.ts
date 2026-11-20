import type { BookingAction, BookingActionOutcome, BookingStatus } from '../types/front-desk-types';

import { ApiError, NetworkError } from '@/shared/api';

import {
  BOOKING_STATUS_LABELS,
  FRONT_DESK_COPY,
  FRONT_DESK_ERROR_FALLBACK,
} from '../config/front-desk-copy';
import {
  ACTION_TARGET_STATUS,
  CONFLICT_STATUS,
  INVALID_STATE_CODE,
  NOT_FOUND_STATUS,
  PENDING_STATUS,
} from '../config/front-desk-rules';

const STATUS_KEYS: readonly string[] = Object.keys(BOOKING_STATUS_LABELS);

const isBookingStatus = (value: string | undefined): value is BookingStatus =>
  value !== undefined && STATUS_KEYS.includes(value);

const isEndedStayRefusal = (error: ApiError, action: BookingAction): boolean =>
  action === 'confirm' &&
  error.code === INVALID_STATE_CODE &&
  error.currentStatus === PENDING_STATUS;

const describeConflict = (error: ApiError, action: BookingAction): string => {
  if (isEndedStayRefusal(error, action)) return FRONT_DESK_COPY.stayEnded;
  if (!isBookingStatus(error.currentStatus)) return error.message;
  return FRONT_DESK_COPY.nowStatus(BOOKING_STATUS_LABELS[error.currentStatus]);
};

const resolveApiOutcome = (error: ApiError, action: BookingAction): BookingActionOutcome => {
  if (error.status === CONFLICT_STATUS) {
    if (error.currentStatus === ACTION_TARGET_STATUS[action]) return { kind: 'done' };
    return { kind: 'changed', message: describeConflict(error, action) };
  }
  if (error.status === NOT_FOUND_STATUS) return { kind: 'changed', message: error.message };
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
