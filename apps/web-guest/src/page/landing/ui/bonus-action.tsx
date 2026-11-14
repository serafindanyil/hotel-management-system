import type { BonusActionProps } from '../types/landing-page-types';

import { ROUTES } from '@/shared/config';
import { LinkButton, Skeleton } from '@/shared/ui';

import { LANDING_PAGE_COPY as COPY } from '../config/landing-page-copy';

export const BonusAction = ({ status }: BonusActionProps) => {
  if (status === 'pending') return <Skeleton className="h-touch-target w-44" />;
  if (status === 'signedIn') {
    return (
      <LinkButton href={ROUTES.accountBonus} variant="secondary" className="w-full lg:w-auto">
        {COPY.seeBonus}
      </LinkButton>
    );
  }
  return (
    <LinkButton href={ROUTES.signUp} className="w-full lg:w-auto">
      {COPY.createAccount}
    </LinkButton>
  );
};
