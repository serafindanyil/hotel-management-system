'use client';

import { useSession } from '@/entities/user';

import { SIGNED_OUT_LINKS } from '../config/site-footer-copy';
import { FooterLink } from './footer-link';

export const FooterSignedOutLinks = () => {
  const { status } = useSession();
  if (status !== 'signedOut') return null;

  return SIGNED_OUT_LINKS.map(({ href, label }) => (
    <FooterLink key={href} href={href} label={label} />
  ));
};
