import type { PublicSettings } from '../types/public-settings';

import { settingsReadPublic } from '@/shared/types';

import {
  PUBLIC_SETTINGS_REVALIDATE_SECONDS,
  PUBLIC_SETTINGS_TIMEOUT_MS,
} from '../config/public-settings-request';

export const fetchPublicSettings = async (): Promise<PublicSettings | null> => {
  try {
    return await settingsReadPublic(
      {},
      {
        timeoutMs: PUBLIC_SETTINGS_TIMEOUT_MS,
        revalidateSeconds: PUBLIC_SETTINGS_REVALIDATE_SECONDS,
      },
    );
  } catch {
    console.error('Public settings request failed; the footer renders without hotel details.');
    return null;
  }
};
