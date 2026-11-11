import { ROUTES } from '@/shared/config';

const RETURN_TO_PARAM = 'returnTo';
const FIXED_BASE = 'http://return-path.invalid';
const UNSAFE_CHARACTERS_PATTERN = /[\u0000-\u001f\u007f\\]/;

const resolveSafePath = (value: unknown): string | null => {
  if (typeof value !== 'string') return null;
  if (!value.startsWith('/') || value.startsWith('//')) return null;
  if (UNSAFE_CHARACTERS_PATTERN.test(value)) return null;
  const url = new URL(value, FIXED_BASE);
  if (url.origin !== new URL(FIXED_BASE).origin) return null;
  return `${url.pathname}${url.search}${url.hash}`;
};

export const parseReturnPath = (value: string | string[] | undefined): string =>
  resolveSafePath(value) ?? ROUTES.account;

export const buildPathWithReturn = (path: string, returnPath: string): string =>
  `${path}?${new URLSearchParams({ [RETURN_TO_PARAM]: returnPath })}`;
