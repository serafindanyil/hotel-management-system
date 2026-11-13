import { HOTEL_NAME } from '@/shared/config';

import { ACCOUNT_LINKS, EXPLORE_LINKS, SITE_FOOTER_COPY } from '../config/site-footer-copy';
import { FooterLinkGroup } from './footer-link-group';
import { FooterSettings } from './footer-settings';
import { FooterSignedOutLinks } from './footer-signed-out-links';

export const SiteFooter = () => (
  <footer className="bg-neutral-500 py-2xl text-neutral-200">
    <div className="mx-auto flex max-w-container flex-col gap-xl px-margin-sm text-center lg:px-margin lg:text-left">
      <div className="grid gap-lg lg:grid-cols-12 lg:gap-gutter">
        <section className="flex flex-col items-center gap-md lg:col-span-4 lg:items-start">
          <p className="text-title-md text-surface-100">{HOTEL_NAME}</p>
          <p className="max-w-card text-body-md">{SITE_FOOTER_COPY.tagline}</p>
        </section>
        <FooterLinkGroup
          title={SITE_FOOTER_COPY.exploreTitle}
          links={EXPLORE_LINKS}
          className="lg:col-span-2 lg:col-start-6"
        />
        <FooterLinkGroup
          title={SITE_FOOTER_COPY.accountTitle}
          links={ACCOUNT_LINKS}
          className="lg:col-span-2"
        >
          <FooterSignedOutLinks />
        </FooterLinkGroup>
        <section className="flex min-w-0 flex-col items-center gap-sm lg:col-span-3 lg:items-start">
          <h3 className="text-label-md text-surface-100">{SITE_FOOTER_COPY.deskTitle}</h3>
          <FooterSettings />
        </section>
      </div>
      <div className="border-t border-neutral-400 pt-lg">
        <p className="text-body-sm">
          {`© ${new Date().getFullYear()} ${SITE_FOOTER_COPY.copyrightSuffix}`}
        </p>
      </div>
    </div>
  </footer>
);
