import type { ApiError } from './api-error';

import { hasApiStatus } from './has-api-status';

const UNAUTHORIZED_STATUS = 401;

export const isUnauthorizedError = (error: unknown): error is ApiError =>
  hasApiStatus(error, UNAUTHORIZED_STATUS);
