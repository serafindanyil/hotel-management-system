import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

import { PUBLIC_ENV } from '@/shared/config';

const FIREBASE_OPTIONS = {
  apiKey: PUBLIC_ENV.firebaseApiKey,
  authDomain: PUBLIC_ENV.firebaseAuthDomain,
  projectId: PUBLIC_ENV.firebaseProjectId,
  appId: PUBLIC_ENV.firebaseAppId,
} as const;

const resolveFirebaseApp = () => (getApps().length ? getApp() : initializeApp(FIREBASE_OPTIONS));

export const firebaseAuth = getAuth(resolveFirebaseApp());
