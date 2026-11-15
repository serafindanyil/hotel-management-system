import type { Money } from '../../../shared/money.js';
import type { PricingUnit, ServiceKind } from './service-kind.js';

import { ServiceRuleError } from './errors.js';

export const MAX_SERVICE_NAME_LENGTH = 100;

export type AdditionalServiceValues = {
  id: string;
  name: string;
  kind: ServiceKind;
  price: Money;
  unit: PricingUnit;
  onSale: boolean;
};

// What a manager sets on a service.
export type ServiceDetails = Pick<AdditionalServiceValues, 'name' | 'kind' | 'price' | 'unit'>;

const assertValidDetails = (details: ServiceDetails): void => {
  if (details.name.length < 1 || details.name.length > MAX_SERVICE_NAME_LENGTH) {
    throw new ServiceRuleError(`The name must be 1 to ${MAX_SERVICE_NAME_LENGTH} characters.`);
  }
  if (details.price.amountMinor < 1) {
    throw new ServiceRuleError('The price must be positive.');
  }
};

// An extra the hotel sells with a stay: meals, a transfer or a SPA treatment.
export class AdditionalService {
  private constructor(private values: AdditionalServiceValues) {}

  // A new service is on sale.
  static create(id: string, details: ServiceDetails): AdditionalService {
    assertValidDetails(details);
    return AdditionalService.restore({ ...details, id, onSale: true });
  }

  static restore(values: AdditionalServiceValues): AdditionalService {
    return new AdditionalService(values);
  }

  get id(): string {
    return this.values.id;
  }

  get name(): string {
    return this.values.name;
  }

  get kind(): ServiceKind {
    return this.values.kind;
  }

  get price(): Money {
    return this.values.price;
  }

  get unit(): PricingUnit {
    return this.values.unit;
  }

  get onSale(): boolean {
    return this.values.onSale;
  }

  // Changes the given details and keeps the others; nothing changes when a value is invalid.
  updateDetails(changes: Partial<ServiceDetails>): void {
    const details: ServiceDetails = {
      name: changes.name ?? this.values.name,
      kind: changes.kind ?? this.values.kind,
      price: changes.price ?? this.values.price,
      unit: changes.unit ?? this.values.unit,
    };
    assertValidDetails(details);
    this.values = { ...this.values, ...details };
  }

  // Taking a service off sale twice changes nothing.
  withdraw(): void {
    this.values = { ...this.values, onSale: false };
  }

  // Putting a service on sale twice changes nothing.
  putOnSale(): void {
    this.values = { ...this.values, onSale: true };
  }
}
