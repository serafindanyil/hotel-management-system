import type { PricingUnit, ServiceKind } from '../application/service-vocabulary.js';

import { MoneyResponse } from '../../../infrastructure/http/money.response.js';

export class ServiceResponse {
  id: string;

  name: string;

  kind: ServiceKind;

  price: MoneyResponse;

  unit: PricingUnit;

  onSale: boolean;
}
