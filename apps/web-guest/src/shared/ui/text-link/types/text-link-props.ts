import type { ComponentProps } from 'react';
import type Link from 'next/link';

export type TextLinkHover = 'underline' | 'fill';

export type TextLinkProps = ComponentProps<typeof Link> & { hover?: TextLinkHover };
