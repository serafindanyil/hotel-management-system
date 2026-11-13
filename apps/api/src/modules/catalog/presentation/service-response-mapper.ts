import type { ServiceView } from '../application/service-view.js';

import { ServiceResponse } from './service.response.js';

import { MoneyResponse } from '../../../infrastructure/http/money.response.js';

export const toServiceResponse = (view: ServiceView): ServiceResponse => ({
  id: view.id,
  name: view.name,
  kind: view.kind,
  price: MoneyResponse.from(view.price),
  unit: view.unit,
  onSale: view.onSale,
});
