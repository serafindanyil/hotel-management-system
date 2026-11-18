import { ApiError } from './api-error';

const UNPROCESSABLE_STATUS = 422;
const RULE_VIOLATED_CODE = 'RULE_VIOLATED';

export const isRuleViolatedError = (error: unknown): error is ApiError =>
  error instanceof ApiError &&
  error.status === UNPROCESSABLE_STATUS &&
  error.code === RULE_VIOLATED_CODE;
