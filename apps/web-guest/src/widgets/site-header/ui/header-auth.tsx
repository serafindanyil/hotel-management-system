import type { HeaderAuthProps } from '../types/site-header-props';

import { ROUTES } from '@/shared/config';
import { LinkButton, Skeleton, TextLink } from '@/shared/ui';

import { SITE_HEADER_COPY } from '../config/site-header-copy';
import { AccountMenu } from './account-menu';

export const HeaderAuth = ({ status, signInHref }: HeaderAuthProps) => {
  if (status === 'signedIn') return <AccountMenu />;
  if (status === 'pending') {
    return (
      <div role="status" className="flex items-center gap-4">
        <Skeleton className="h-6 w-16" />
        <Skeleton className="h-touch-target w-24" />
        <span className="sr-only">{SITE_HEADER_COPY.sessionLoading}</span>
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-4">
      <TextLink href={signInHref}>{SITE_HEADER_COPY.signIn}</TextLink>
      <LinkButton href={ROUTES.signUp}>{SITE_HEADER_COPY.signUp}</LinkButton>
    </div>
  );
};
