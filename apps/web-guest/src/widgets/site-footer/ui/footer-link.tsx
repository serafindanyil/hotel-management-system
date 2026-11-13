import type { FooterLinkProps } from '../types/site-footer-props';

import { TextLink } from '@/shared/ui';

export const FooterLink = ({ href, label }: FooterLinkProps) => (
  <li>
    <TextLink
      href={href}
      className="inline-flex min-h-touch-target items-center text-secondary-100"
    >
      {label}
    </TextLink>
  </li>
);
