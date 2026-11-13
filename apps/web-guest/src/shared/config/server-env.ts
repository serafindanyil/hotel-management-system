import { z } from 'zod';

const SERVER_ENV_SCHEMA = z.object({
  apiInternalUrl: z.url(),
});

type ServerEnv = z.infer<typeof SERVER_ENV_SCHEMA>;

let cachedServerEnv: ServerEnv | undefined;

export const getServerEnv = (): ServerEnv => {
  cachedServerEnv ??= SERVER_ENV_SCHEMA.parse({
    apiInternalUrl: process.env.API_INTERNAL_URL,
  });
  return cachedServerEnv;
};
