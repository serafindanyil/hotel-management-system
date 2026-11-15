import type { ServiceFieldName, ServiceFormFailure } from '../types/service-types';

import { mapFormError } from '@/shared/lib';

import { SERVICE_ERROR_FALLBACK } from '../config/service-copy';

const API_FIELD_MAP = {
  name: 'name',
  kind: 'kind',
  priceMinor: 'priceUah',
  unit: 'unit',
} as const satisfies Record<string, ServiceFieldName>;

export const mapServiceError = (error: unknown): ServiceFormFailure =>
  mapFormError(error, { fieldMap: API_FIELD_MAP, fallback: SERVICE_ERROR_FALLBACK });
