const KOPIYKAS_PER_UAH = 100;

// How many points a stay earns: one per full bonus rate of its total.
export class BonusPolicy {
  private constructor(private readonly rateMinor: number) {}

  static ofRateUah(rateUah: number): BonusPolicy {
    if (!Number.isInteger(rateUah) || rateUah <= 0) {
      throw new RangeError('The bonus rate must be a positive whole number of hryvnias.');
    }
    return new BonusPolicy(rateUah * KOPIYKAS_PER_UAH);
  }

  pointsFor(totalMinor: number): number {
    return Math.floor(totalMinor / this.rateMinor);
  }
}
