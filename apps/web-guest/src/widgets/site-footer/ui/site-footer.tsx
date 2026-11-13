import { HOTEL_NAME } from '@/shared/config';

import {
  ACCOUNT_LINKS,
  EXPLORE_LINKS,
  SITE_FOOTER_COPY,
} from '../config/site-footer-copy';
import { FooterLinkGroup } from './footer-link-group';
import { FooterSettings } from './footer-settings';
import { FooterSignedOutLinks } from './footer-signed-out-links';

export const SiteFooter = () => (
  <footer className="bg-dark-100 text-secondary-100">
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-4">
      <section className="flex flex-col gap-3 lg:col-span-2">
        <p className="text-title-md">{HOTEL_NAME}</p>
        <p className="max-w-card text-body-sm">{SITE_FOOTER_COPY.tagline}</p>
      </section>
      <FooterLinkGroup title={SITE_FOOTER_COPY.exploreTitle} links={EXPLORE_LINKS} />
      <FooterLinkGroup title={SITE_FOOTER_COPY.accountTitle} links={ACCOUNT_LINKS}>
        <FooterSignedOutLinks />
      </FooterLinkGroup>
    </div>
    <div className="mx-auto flex max-w-7xl flex-col gap-2 border-t border-neutral-300 px-4 py-6">
      <FooterSettings />
      <p className="text-body-sm">
        {`© ${new Date().getFullYear()} ${SITE_FOOTER_COPY.copyrightSuffix}`}
      </p>
    </div>
  </footer>
);
