import { z } from 'zod';

const SERVER_ENV_SCHEMA = z.object({
  apiInternalUrl: z.url(),
});

const ADMIN_APP_ORIGIN_SCHEMA = z
  .url({ protocol: /^https?$/ })
  .transform((value) => new URL(value).origin);

type ServerEnv = z.infer<typeof SERVER_ENV_SCHEMA>;

let cachedServerEnv: ServerEnv | undefined;

export const getServerEnv = (): ServerEnv => {
  cachedServerEnv ??= SERVER_ENV_SCHEMA.parse({
    apiInternalUrl: process.env.API_INTERNAL_URL,
  });
  return cachedServerEnv;
};

let isAdminAppOriginResolved = false;
let cachedAdminAppOrigin: string | undefined;

const resolveAdminAppOrigin = (): string | undefined => {
  const raw = process.env.ADMIN_APP_ORIGIN;
  if (!raw) return undefined;

  const parsed = ADMIN_APP_ORIGIN_SCHEMA.safeParse(raw);
  if (!parsed.success) {
    console.error('ADMIN_APP_ORIGIN is set but is not a valid http(s) URL; it is ignored.');
    return undefined;
  }
  return parsed.data;
};

export const getAdminAppOrigin = (): string | undefined => {
  if (!isAdminAppOriginResolved) {
    cachedAdminAppOrigin = resolveAdminAppOrigin();
    isAdminAppOriginResolved = true;
  }
  return cachedAdminAppOrigin;
};
