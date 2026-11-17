import type { Money } from '../../../shared/money.js';
import type { ServiceUnit } from './service-pricing.js';
import type { StayPeriod } from './stay-period.js';

import { SERVICE_PRICING } from './service-pricing.js';

export type PricedService = {
  serviceId: string;
  name: string;
  unit: ServiceUnit;
  unitPrice: Money;
};

export type PriceQuote = {
  nights: number;
  roomLine: { unitPrice: Money; quantity: number; amount: Money };
  serviceLines: {
    serviceId: string;
    name: string;
    unit: ServiceUnit;
    unitPrice: Money;
    quantity: number;
    amount: Money;
  }[];
  total: Money;
};

export class PriceCalculator {
  price(rate: Money, stay: StayPeriod, services: readonly PricedService[]): PriceQuote {
    const nights = stay.nights();
    const roomLine = { unitPrice: rate, quantity: nights, amount: rate.times(nights) };
    const serviceLines = services.map((service) => {
      const pricing = SERVICE_PRICING[service.unit];
      return {
        serviceId: service.serviceId,
        name: service.name,
        unit: service.unit,
        unitPrice: service.unitPrice,
        quantity: pricing.quantity(stay),
        amount: pricing.price(service.unitPrice, stay),
      };
    });
    const total = serviceLines.reduce((sum, line) => sum.plus(line.amount), roomLine.amount);
    return { nights, roomLine, serviceLines, total };
  }
}
