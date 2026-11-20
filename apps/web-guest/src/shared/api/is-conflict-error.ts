import type { ApiError } from './api-error';

import { hasApiStatus } from './has-api-status';

const CONFLICT_STATUS = 409;

export const isConflictError = (error: unknown): error is ApiError =>
  hasApiStatus(error, CONFLICT_STATUS);
