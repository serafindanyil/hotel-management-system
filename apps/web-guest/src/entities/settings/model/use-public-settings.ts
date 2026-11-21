import { useQuery } from '@tanstack/react-query';

import { publicSettingsQueryOptions } from '../api/public-settings-query-options';

export const usePublicSettings = () => useQuery(publicSettingsQueryOptions());
