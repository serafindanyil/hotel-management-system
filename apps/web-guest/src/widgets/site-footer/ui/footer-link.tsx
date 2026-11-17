import type { FooterLinkProps } from '../types/site-footer-props';

import { TextLink } from '@/shared/ui';

export const FooterLink = ({ href, label }: FooterLinkProps) => (
  <li>
    <TextLink
      href={href}
      className="inline-flex items-center text-body-md text-neutral-200 lg:text-body-lg"
    >
      {label}
    </TextLink>
  </li>
);
