import type { SignedOutLinksProps } from '../types/site-header-props';

import { ROUTES } from '@/shared/config';
import { LinkButton, TextLink } from '@/shared/ui';

import { NAV_LINK_CLASS } from '../config/nav-link-class';
import { SITE_HEADER_COPY } from '../config/site-header-copy';

const SIGN_UP_CLASS = 'w-full duration-state-change ease-state-change lg:w-auto';

export const SignedOutLinks = ({ signInHref }: SignedOutLinksProps) => (
  <>
    <TextLink href={signInHref} className={NAV_LINK_CLASS}>
      {SITE_HEADER_COPY.signIn}
    </TextLink>
    <LinkButton href={ROUTES.signUp} variant="outlineLight" className={SIGN_UP_CLASS}>
      {SITE_HEADER_COPY.signUp}
    </LinkButton>
  </>
);
