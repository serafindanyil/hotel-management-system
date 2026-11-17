import type { Money } from '../../../shared/money.js';
import type { StayPeriod } from './stay-period.js';

export type ServiceUnit = 'PER_NIGHT' | 'PER_STAY';

// How an extra's unit price turns into an amount for a stay.
export interface ServicePricingStrategy {
  quantity(stay: StayPeriod): number;
  price(unitPrice: Money, stay: StayPeriod): Money;
}

export class PerNightPricing implements ServicePricingStrategy {
  quantity(stay: StayPeriod): number {
    return stay.nights();
  }

  price(unitPrice: Money, stay: StayPeriod): Money {
    return unitPrice.times(this.quantity(stay));
  }
}

export class PerStayPricing implements ServicePricingStrategy {
  quantity(): number {
    return 1;
  }

  price(unitPrice: Money): Money {
    return unitPrice.times(this.quantity());
  }
}

export const SERVICE_PRICING: Record<ServiceUnit, ServicePricingStrategy> = {
  PER_NIGHT: new PerNightPricing(),
  PER_STAY: new PerStayPricing(),
};
