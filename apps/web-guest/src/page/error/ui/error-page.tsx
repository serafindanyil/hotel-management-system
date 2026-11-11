import type { ErrorPageProps } from '../types/error-page-props';

import { ROUTES } from '@/shared/config';
import { Button, CenteredCard, LinkButton } from '@/shared/ui';

import { ERROR_PAGE_COPY } from '../config/error-page-copy';

export const ErrorPage = ({ onRetry }: ErrorPageProps) => (
  <CenteredCard title={ERROR_PAGE_COPY.title}>
    <p className="text-body-md text-neutral-300">{ERROR_PAGE_COPY.text}</p>
    <Button isFullWidth onClick={onRetry}>
      {ERROR_PAGE_COPY.tryAgain}
    </Button>
    <LinkButton href={ROUTES.home} variant="secondary" isFullWidth>
      {ERROR_PAGE_COPY.goHome}
    </LinkButton>
  </CenteredCard>
);
