import type { ValidationOptions } from 'class-validator';

import { registerDecorator } from 'class-validator';

import { CalendarDate } from '../../../shared/calendar-date.js';

const isCalendarDate = (value: unknown): boolean => {
  if (typeof value !== 'string') return false;
  try {
    CalendarDate.parse(value);
    return true;
  } catch {
    return false;
  }
};

// Passes for a real calendar date written YYYY-MM-DD.
export const IsCalendarDate =
  (options?: ValidationOptions) =>
  (target: object, propertyName: string): void => {
    registerDecorator({
      name: 'isCalendarDate',
      target: target.constructor,
      propertyName,
      options: { message: `${propertyName} must be a real date written YYYY-MM-DD.`, ...options },
      validator: { validate: isCalendarDate },
    });
  };
