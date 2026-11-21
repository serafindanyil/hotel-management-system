import { SETTINGS_STALE_TIME_MS } from '@/shared/config';
import { settingsReadPublicQueryOptions } from '@/shared/types';

export const publicSettingsQueryOptions = () => ({
  ...settingsReadPublicQueryOptions(),
  staleTime: SETTINGS_STALE_TIME_MS,
});
