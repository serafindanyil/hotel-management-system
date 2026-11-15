'use client';

import type { ErrorPageProps } from '../types/error-page-props';

import { ROUTES } from '@/shared/config';
import { useRetryRender } from '@/shared/lib';
import { Button, CenteredCard, LinkButton } from '@/shared/ui';

import { ERROR_PAGE_COPY } from '../config/error-page-copy';

export const ErrorPage = ({ reset }: ErrorPageProps) => {
  const handleRetry = useRetryRender(reset);

  return (
    <CenteredCard title={ERROR_PAGE_COPY.title}>
      <p className="text-body-md text-neutral-300">{ERROR_PAGE_COPY.text}</p>
      <Button isFullWidth onClick={handleRetry}>
        {ERROR_PAGE_COPY.tryAgain}
      </Button>
      <LinkButton href={ROUTES.home} variant="secondary" isFullWidth>
        {ERROR_PAGE_COPY.goHome}
      </LinkButton>
    </CenteredCard>
  );
};
