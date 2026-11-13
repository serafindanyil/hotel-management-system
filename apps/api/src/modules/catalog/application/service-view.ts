import type { Money } from '../../../shared/money.js';
import type { AdditionalService } from '../domain/additional-service.js';
import type { PricingUnit, ServiceKind } from '../domain/service-kind.js';

export type ServiceView = {
  id: string;
  name: string;
  kind: ServiceKind;
  price: Money;
  unit: PricingUnit;
  onSale: boolean;
};

export const toServiceView = (service: AdditionalService): ServiceView => ({
  id: service.id,
  name: service.name,
  kind: service.kind,
  price: service.price,
  unit: service.unit,
  onSale: service.onSale,
});
