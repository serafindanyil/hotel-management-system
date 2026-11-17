import { TextLink } from '@/shared/ui';

import { SITE_FOOTER_COPY as COPY } from '../config/site-footer-copy';

const MAILTO_PREFIX = 'mailto:';

export const FooterDeskContacts = () => (
  <>
    <p className="text-body-md lg:text-body-sm">{COPY.deskAddress}</p>
    <TextLink
      href={`${MAILTO_PREFIX}${COPY.deskEmail}`}
      className="break-all text-body-md text-neutral-200 lg:text-body-lg"
    >
      {COPY.deskEmail}
    </TextLink>
    <p className="text-body-md tabular-nums lg:text-body-sm">{COPY.deskPhone}</p>
  </>
);
