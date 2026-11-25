import { ROUTES } from '@/shared/config';

const parseAbsoluteUrl = (value: unknown): URL | null => {
  if (typeof value !== 'string') return null;
  try {
    return new URL(value);
  } catch {
    return null;
  }
};

export const resolveSignInHref = (
  continueUrl: string | string[] | undefined,
  allowedOrigin: string | undefined,
): string => {
  const url = parseAbsoluteUrl(continueUrl);
  if (!url || !allowedOrigin || url.origin !== allowedOrigin) return ROUTES.signIn;
  return `${allowedOrigin}${url.pathname}${url.search}`;
};
