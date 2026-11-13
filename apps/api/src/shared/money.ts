export type Currency = 'UAH';

export const CURRENCY: Currency = 'UAH';

// An amount of whole kopiykas in hryvnias; never a fraction, never negative.
export class Money {
  private constructor(readonly amountMinor: number) {}

  static ofMinor(amountMinor: number): Money {
    if (!Number.isSafeInteger(amountMinor) || amountMinor < 0) {
      throw new RangeError('An amount is a non-negative integer of kopiykas.');
    }
    return new Money(amountMinor);
  }

  get currency(): Currency {
    return CURRENCY;
  }
}
