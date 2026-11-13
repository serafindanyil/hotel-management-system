import type { HeaderAuthProps } from '../types/site-header-props';

import { ROUTES } from '@/shared/config';
import { LinkButton, Skeleton, TextLink } from '@/shared/ui';

import { NAV_LINK_CLASS } from '../config/nav-link-class';
import { SITE_HEADER_COPY } from '../config/site-header-copy';
import { AccountMenu } from './account-menu';

export const HeaderAuth = ({ status, signInHref }: HeaderAuthProps) => {
  if (status === 'signedIn') return <AccountMenu />;
  if (status === 'pending') {
    return (
      <div role="status" className="flex items-center gap-md">
        <Skeleton className="h-6 w-16" />
        <Skeleton className="h-touch-target w-24" />
        <span className="sr-only">{SITE_HEADER_COPY.sessionLoading}</span>
      </div>
    );
  }
  return (
    <>
      <TextLink href={signInHref} className={NAV_LINK_CLASS}>
        {SITE_HEADER_COPY.signIn}
      </TextLink>
      <LinkButton href={ROUTES.signUp} variant="outlineLight" className="w-full lg:w-auto">
        {SITE_HEADER_COPY.signUp}
      </LinkButton>
    </>
  );
};
