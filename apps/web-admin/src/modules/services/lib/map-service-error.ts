import type { ServiceFieldName, ServiceFormFailure } from '../types/service-types';

import { ApiError } from '@/shared/api';
import { mapApiFieldErrors } from '@/shared/lib';

import { SERVICE_ERROR_FALLBACK } from '../config/service-copy';

const API_FIELD_MAP = {
  name: 'name',
  kind: 'kind',
  priceMinor: 'priceUah',
  unit: 'unit',
} as const satisfies Record<string, ServiceFieldName>;

const mapApiError = (error: ApiError): ServiceFormFailure => {
  if (error.fieldErrors?.length) return mapApiFieldErrors(error, API_FIELD_MAP);
  return { fieldErrors: {}, message: error.message };
};

export const mapServiceError = (error: unknown): ServiceFormFailure => {
  if (error instanceof ApiError) return mapApiError(error);
  if (error instanceof Error) return { fieldErrors: {}, message: error.message };
  return { fieldErrors: {}, message: SERVICE_ERROR_FALLBACK };
};
