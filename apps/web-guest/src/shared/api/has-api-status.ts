import { ApiError } from './api-error';

export const hasApiStatus = (error: unknown, status: number): error is ApiError =>
  error instanceof ApiError && error.status === status;
