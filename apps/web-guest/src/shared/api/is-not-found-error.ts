import type { ApiError } from './api-error';

import { hasApiStatus } from './has-api-status';

const NOT_FOUND_STATUS = 404;

export const isNotFoundError = (error: unknown): error is ApiError =>
  hasApiStatus(error, NOT_FOUND_STATUS);
