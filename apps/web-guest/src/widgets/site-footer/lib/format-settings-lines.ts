import type { PublicSettings } from '../types/public-settings';

const HOUR_DIGITS = 2;
const LINE_SEPARATOR = ' · ';

const formatHour = (hour: number): string => `${String(hour).padStart(HOUR_DIGITS, '0')}:00`;

const joinParts = (parts: string[]): string => parts.join(LINE_SEPARATOR);

export const formatHoursLine = ({ checkInHour, checkOutHour }: PublicSettings): string =>
  joinParts([`Check-in ${formatHour(checkInHour)}`, `Check-out ${formatHour(checkOutHour)}`]);

export const formatBookingNote = ({ cancellationWindowHours }: PublicSettings): string =>
  joinParts(['Pay at the hotel', `Free cancellation ${cancellationWindowHours}h before check-in`]);
