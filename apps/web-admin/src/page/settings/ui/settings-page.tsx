import { SettingsForm } from '@/modules/settings';

import { SETTINGS_PAGE_COPY } from '../config/settings-page-copy';

export const SettingsPage = () => (
  <>
    <h1 className="text-2xl font-semibold">{SETTINGS_PAGE_COPY.title}</h1>
    <SettingsForm />
  </>
);
