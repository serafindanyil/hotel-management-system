import type { BookingStatus } from './booking-status.js';

import { MAX_PENDING_BOOKINGS } from './booking-limits.js';

import { DomainError } from '../../../shared/domain-error.js';

export class InvalidStayError extends DomainError {
  readonly code = 'RULE_VIOLATED';

  constructor(message: string) {
    super(message);
  }
}

export class CapacityExceededError extends DomainError {
  readonly code = 'RULE_VIOLATED';

  constructor(roomNumber: string, capacity: number) {
    super(`Room ${roomNumber} holds at most ${capacity} guests.`);
  }
}

export class QuotedPriceChangedError extends DomainError {
  readonly code = 'RULE_VIOLATED';

  constructor() {
    super('The price changed since your quote. Check the new total and book again.');
  }
}

export class RoomUnavailableError extends DomainError {
  readonly code = 'ROOM_UNAVAILABLE';

  constructor() {
    super('The room is already booked for some of these nights.');
  }
}

export class PendingLimitReachedError extends DomainError {
  readonly code = 'RULE_VIOLATED';

  constructor() {
    super(
      `You already have ${MAX_PENDING_BOOKINGS} bookings waiting for confirmation. Wait for the hotel to confirm one, or cancel one, before booking again.`,
    );
  }
}

export class BookingBusyError extends DomainError {
  readonly code = 'UPSTREAM_UNAVAILABLE';

  constructor() {
    super('The booking service is busy, try again.');
  }
}

export class InvalidBookingStateError extends DomainError {
  readonly code = 'INVALID_BOOKING_STATE';

  constructor(
    readonly currentStatus: BookingStatus,
    message?: string,
  ) {
    super(message ?? `This booking is ${currentStatus} and does not allow this action.`);
  }

  override replyFields(): Record<string, unknown> {
    return { currentStatus: this.currentStatus };
  }
}

export class CancellationClosedError extends DomainError {
  readonly code = 'RULE_VIOLATED';

  constructor(readonly windowHours: number) {
    super(
      `Free cancellation ends ${windowHours} hours before check-in. Contact the hotel to cancel.`,
    );
  }
}
