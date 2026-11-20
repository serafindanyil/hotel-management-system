import type { QuoteRequest } from '@/shared/types';

export const buildChoiceKey = (request: QuoteRequest): string => JSON.stringify(request);
