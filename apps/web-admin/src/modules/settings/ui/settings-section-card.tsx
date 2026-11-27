import type { SettingsSectionCardProps } from '../types/settings-ui-props';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui';

import { SETTINGS_SECTION_COPY } from '../config/settings-copy';

export const SettingsSectionCard = ({ sectionId, children }: SettingsSectionCardProps) => {
  const { title, description } = SETTINGS_SECTION_COPY[sectionId];

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-1 sm:grid-cols-2">{children}</CardContent>
    </Card>
  );
};
