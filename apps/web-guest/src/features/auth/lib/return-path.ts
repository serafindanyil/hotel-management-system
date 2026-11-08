import { ROUTES } from '@/shared/config';

const RETURN_TO_PARAM = 'returnTo';

const isSafeReturnPath = (value: unknown): value is string =>
  typeof value === 'string' &&
  value.startsWith('/') &&
  !value.startsWith('//') &&
  !value.startsWith('/\\');

export const parseReturnPath = (value: string | string[] | undefined): string =>
  isSafeReturnPath(value) ? value : ROUTES.account;

export const buildPathWithReturn = (path: string, returnPath: string): string =>
  `${path}?${new URLSearchParams({ [RETURN_TO_PARAM]: returnPath })}`;
