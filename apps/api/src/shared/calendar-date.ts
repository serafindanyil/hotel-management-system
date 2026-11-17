const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const MS_PER_DAY = 86_400_000;

const pad = (value: number, length: number): string => String(value).padStart(length, '0');

// The offset of a time zone from UTC, in milliseconds, at the given instant.
const readZoneOffsetMs = (instant: Date, timeZone: string): number => {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
  }).formatToParts(instant);
  const read = (type: Intl.DateTimeFormatPartTypes): number =>
    Number(parts.find((part) => part.type === type)?.value);
  const wallClockAsUtc = Date.UTC(
    read('year'),
    read('month') - 1,
    read('day'),
    read('hour'),
    read('minute'),
    read('second'),
  );
  return wallClockAsUtc - instant.getTime();
};

// A date on the hotel's calendar, without a time or a zone.
export class CalendarDate {
  private constructor(private readonly utcMidnightMs: number) {}

  static parse(text: string): CalendarDate {
    const match = DATE_PATTERN.exec(text);
    if (match === null) {
      throw new RangeError('A calendar date is written YYYY-MM-DD.');
    }
    const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
    const date = new Date(Date.UTC(year, month - 1, day));
    const isReal =
      date.getUTCFullYear() === year &&
      date.getUTCMonth() === month - 1 &&
      date.getUTCDate() === day;
    if (!isReal) {
      throw new RangeError('A calendar date must exist.');
    }
    return new CalendarDate(date.getTime());
  }

  // From a stored date-only value, which Prisma returns as UTC midnight.
  static fromDate(date: Date): CalendarDate {
    return new CalendarDate(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  }

  toDate(): Date {
    return new Date(this.utcMidnightMs);
  }

  toString(): string {
    const date = this.toDate();
    return `${pad(date.getUTCFullYear(), 4)}-${pad(date.getUTCMonth() + 1, 2)}-${pad(date.getUTCDate(), 2)}`;
  }

  addDays(days: number): CalendarDate {
    return new CalendarDate(this.utcMidnightMs + days * MS_PER_DAY);
  }

  // Whole days from this date to the other; negative when the other is earlier.
  daysUntil(other: CalendarDate): number {
    return Math.round((other.utcMidnightMs - this.utcMidnightMs) / MS_PER_DAY);
  }

  compare(other: CalendarDate): number {
    return Math.sign(this.utcMidnightMs - other.utcMidnightMs);
  }

  isBefore(other: CalendarDate): boolean {
    return this.compare(other) < 0;
  }

  isAfter(other: CalendarDate): boolean {
    return this.compare(other) > 0;
  }

  equals(other: CalendarDate): boolean {
    return this.compare(other) === 0;
  }

  // The UTC instant at which a wall clock in the zone reads this date at the hour.
  atHour(hour: number, timeZone: string): Date {
    const wallClockAsUtc = new Date(this.utcMidnightMs + hour * 3_600_000);
    const firstGuess = new Date(
      wallClockAsUtc.getTime() - readZoneOffsetMs(wallClockAsUtc, timeZone),
    );
    return new Date(wallClockAsUtc.getTime() - readZoneOffsetMs(firstGuess, timeZone));
  }
}
