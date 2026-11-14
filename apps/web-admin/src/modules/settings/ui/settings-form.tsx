'use client';

import { ErrorState, LoadingState } from '@/shared/ui';

import { SETTINGS_COPY } from '../config/settings-copy';
import { useSettings } from '../model/use-settings';
import { SettingsFormFields } from './settings-form-fields';

export const SettingsForm = () => {
  const { state, actions } = useSettings();

  if (state.status === 'pending') return <LoadingState label={SETTINGS_COPY.loading} />;
  if (state.status === 'error' || !state.settings) {
    return (
      <ErrorState
        message={SETTINGS_COPY.errorTitle}
        retryLabel={SETTINGS_COPY.retry}
        onRetry={actions.retry}
      />
    );
  }
  return <SettingsFormFields settings={state.settings} />;
};
