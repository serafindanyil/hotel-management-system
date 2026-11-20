import {
  isConflictError,
  isRuleViolatedError,
  isUnauthorizedError,
  NetworkError,
} from '@/shared/api';

import { ROOM_UNAVAILABLE_CODE } from '../config/booking-panel-config';

export type BookingFailureKind = 'unavailable' | 'ruleViolated' | 'unauthorized' | 'other';

const isRoomUnavailableError = (error: unknown): boolean =>
  isConflictError(error) && error.code === ROOM_UNAVAILABLE_CODE;

export const classifyBookingError = (error: unknown): BookingFailureKind => {
  if (error instanceof NetworkError || isRoomUnavailableError(error)) return 'unavailable';
  if (isRuleViolatedError(error)) return 'ruleViolated';
  if (isUnauthorizedError(error)) return 'unauthorized';
  return 'other';
};
