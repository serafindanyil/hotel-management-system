import type { Money } from '../../../shared/money.js';
import type { ServiceUnit } from './service-pricing.js';
import type { StayPeriod } from './stay-period.js';

import { SERVICE_PRICING } from './service-pricing.js';

export type PricedService = {
  serviceId: string;
  unit: ServiceUnit;
  unitPrice: Money;
};

// A priced service that also carries the name a quote shows.
export type NamedService = PricedService & { name: string };

// The lines of a quote carry whatever the priced services carried, such as a name.
export type PriceQuote<S extends PricedService = PricedService> = {
  nights: number;
  roomLine: { unitPrice: Money; quantity: number; amount: Money };
  serviceLines: (S & { quantity: number; amount: Money })[];
  total: Money;
};

export class PriceCalculator {
  price<S extends PricedService>(
    rate: Money,
    stay: StayPeriod,
    services: readonly S[],
  ): PriceQuote<S> {
    const nights = stay.nights();
    const roomLine = { unitPrice: rate, quantity: nights, amount: rate.times(nights) };
    const serviceLines = services.map((service) => {
      const pricing = SERVICE_PRICING[service.unit];
      return {
        ...service,
        quantity: pricing.quantity(stay),
        amount: pricing.price(service.unitPrice, stay),
      };
    });
    const total = serviceLines.reduce((sum, line) => sum.plus(line.amount), roomLine.amount);
    return { nights, roomLine, serviceLines, total };
  }
}
