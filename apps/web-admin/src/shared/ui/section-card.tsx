import type { SectionCardProps } from '@/shared/types';

import { useId } from 'react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './card';

export const SectionCard = ({ title, description, children }: SectionCardProps) => {
  const titleId = useId();

  return (
    <Card role="region" aria-labelledby={titleId}>
      <CardHeader>
        <CardTitle>
          <h2 id={titleId}>{title}</h2>
        </CardTitle>
        {description !== undefined && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
};
