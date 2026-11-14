import type { CreateServiceRequest, ServiceResponse } from '@/shared/types';
import type { ServiceFormValues } from '../types/service-types';

import { formatPriceInput, parsePriceMinor } from '@/shared/lib';

export const SERVICE_FORM_DEFAULTS: ServiceFormValues = {
  name: '',
  kind: 'MEALS',
  priceUah: '',
  unit: 'PER_NIGHT',
};

export const buildServiceFormValues = (service: ServiceResponse): ServiceFormValues => ({
  name: service.name,
  kind: service.kind,
  priceUah: formatPriceInput(service.price.amountMinor),
  unit: service.unit,
});

export const buildServiceRequest = (values: ServiceFormValues): CreateServiceRequest => ({
  name: values.name.trim(),
  kind: values.kind,
  priceMinor: parsePriceMinor(values.priceUah),
  unit: values.unit,
});
