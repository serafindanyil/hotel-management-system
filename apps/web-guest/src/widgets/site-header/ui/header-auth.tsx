import type { HeaderAuthProps } from '../types/site-header-props';

import { AccountMenu } from './account-menu';
import { MobileAccountLinks } from './mobile-account-links';
import { SignedOutLinks } from './signed-out-links';

export const HeaderAuth = ({ status, signInHref }: HeaderAuthProps) => {
  if (status === 'signedIn') {
    return (
      <>
        <div className="hidden lg:contents">
          <AccountMenu />
        </div>
        <MobileAccountLinks />
      </>
    );
  }
  if (status === 'pending') {
    return (
      <div aria-hidden="true" className="invisible hidden lg:contents">
        <SignedOutLinks signInHref={signInHref} />
      </div>
    );
  }
  return <SignedOutLinks signInHref={signInHref} />;
};
