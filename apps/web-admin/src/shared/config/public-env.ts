import { z } from 'zod';

const PUBLIC_ENV_SCHEMA = z.object({
  apiUrl: z.url(),
  firebaseApiKey: z.string().min(1),
  firebaseAuthDomain: z.string().min(1),
  firebaseProjectId: z.string().min(1),
  firebaseAppId: z.string().min(1),
});

export const PUBLIC_ENV = PUBLIC_ENV_SCHEMA.parse({
  apiUrl: process.env.NEXT_PUBLIC_API_URL,
  firebaseApiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  firebaseAuthDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  firebaseProjectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  firebaseAppId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
});
