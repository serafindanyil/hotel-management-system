import { SettingsForm } from '@/modules/settings';
import { PageHeader } from '@/shared/ui';

import { SETTINGS_PAGE_COPY } from '../config/settings-page-copy';

export const SettingsPage = () => (
  <>
    <PageHeader title={SETTINGS_PAGE_COPY.title} description={SETTINGS_PAGE_COPY.description} />
    <SettingsForm />
  </>
);
