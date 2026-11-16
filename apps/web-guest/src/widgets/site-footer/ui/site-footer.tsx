import type { SiteFooterProps } from '../types/site-footer-props';

import { HOTEL_NAME } from '@/shared/config';
import { LogoMark } from '@/shared/ui';

import { FOOTER_TITLE_CLASS } from '../config/footer-classes';
import { ACCOUNT_LINKS, EXPLORE_LINKS, SITE_FOOTER_COPY } from '../config/site-footer-copy';
import { formatBookingNote, formatHoursLine } from '../lib/format-settings-lines';
import { FooterDeskContacts } from './footer-desk-contacts';
import { FooterLinkGroup } from './footer-link-group';
import { FooterSignedOutLinks } from './footer-signed-out-links';

export const SiteFooter = ({ settings }: SiteFooterProps) => (
  <footer className="bg-neutral-500 py-2xl text-neutral-200">
    <div className="mx-auto flex max-w-container flex-col gap-xl px-margin-sm text-center lg:px-margin lg:text-left">
      <div className="grid gap-lg lg:grid-cols-12 lg:gap-gutter">
        <section className="flex flex-col items-center gap-md lg:col-span-4 lg:items-start">
          <div className="flex items-center gap-2.5 lg:gap-sm">
            <LogoMark size={28} strokeWidth={1.5} className="text-surface-100 lg:hidden" />
            <LogoMark size={22} strokeWidth={1.25} className="hidden text-primary-100 lg:block" />
            <p className="text-headline-sm font-medium tracking-tight text-surface-100 lg:text-title-md lg:font-normal lg:tracking-normal">
              {HOTEL_NAME}
            </p>
          </div>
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
        <section className="flex min-w-0 flex-col items-center gap-xs lg:col-span-3 lg:items-start lg:gap-sm">
          <h3 className={FOOTER_TITLE_CLASS}>{SITE_FOOTER_COPY.deskTitle}</h3>
          <div className="flex min-w-0 flex-col items-center gap-xs lg:items-start">
            {settings && <p className="text-body-md lg:text-body-sm">{formatHoursLine(settings)}</p>}
            <FooterDeskContacts />
          </div>
        </section>
      </div>
      <div className="flex flex-col items-center gap-xs border-t border-neutral-400 pt-md lg:flex-row lg:justify-between lg:gap-sm lg:pt-lg">
        <p className="text-body-md lg:text-body-sm">
          {`© ${new Date().getFullYear()} ${SITE_FOOTER_COPY.copyrightSuffix}`}
        </p>
        {settings && <p className="text-body-md lg:text-body-sm">{formatBookingNote(settings)}</p>}
      </div>
    </div>
  </footer>
);
