import type { FooterLinkProps } from '../types/site-footer-props';

import { TextLink } from '@/shared/ui';

export const FooterLink = ({ href, label }: FooterLinkProps) => (
  <li>
    <TextLink
      href={href}
      className="inline-flex min-h-touch-target items-center text-body-lg text-neutral-200 hover:text-secondary-100 hover:underline lg:min-h-0"
    >
      {label}
    </TextLink>
  </li>
);
