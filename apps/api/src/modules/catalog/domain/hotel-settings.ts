import { SettingsOutOfRangeError } from './errors.js';

export type HotelSettingsValues = {
  checkInHour: number;
  checkOutHour: number;
  cancellationWindowHours: number;
  bonusRateUah: number;
};

type Range = { min: number; max: number };

const MAX_HOUR = 23;
const MAX_CANCELLATION_WINDOW_HOURS = 168;
const MAX_BONUS_RATE_UAH = 10_000;

const RANGES: Record<keyof HotelSettingsValues, Range> = {
  checkInHour: { min: 0, max: MAX_HOUR },
  checkOutHour: { min: 0, max: MAX_HOUR },
  cancellationWindowHours: { min: 0, max: MAX_CANCELLATION_WINDOW_HOURS },
  bonusRateUah: { min: 1, max: MAX_BONUS_RATE_UAH },
};

const assertInRange = (values: HotelSettingsValues): void => {
  for (const field of Object.keys(RANGES) as (keyof HotelSettingsValues)[]) {
    const { min, max } = RANGES[field];
    const value = values[field];
    if (!Number.isInteger(value) || value < min || value > max) {
      throw new SettingsOutOfRangeError(field, min, max);
    }
  }
};

// The hotel's single settings record.
export class HotelSettings {
  private constructor(private values: HotelSettingsValues) {}

  static restore(values: HotelSettingsValues): HotelSettings {
    return new HotelSettings({ ...values });
  }

  get checkInHour(): number {
    return this.values.checkInHour;
  }

  get checkOutHour(): number {
    return this.values.checkOutHour;
  }

  get cancellationWindowHours(): number {
    return this.values.cancellationWindowHours;
  }

  get bonusRateUah(): number {
    return this.values.bonusRateUah;
  }

  // Replaces all four values, or none when one is out of range.
  update(values: HotelSettingsValues): void {
    assertInRange(values);
    this.values = { ...values };
  }
}
