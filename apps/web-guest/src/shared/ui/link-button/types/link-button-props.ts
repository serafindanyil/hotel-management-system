import type { ComponentProps } from 'react';
import type Link from 'next/link';

import type { ButtonVariant } from '@/shared/ui/button';

export type LinkButtonProps = ComponentProps<typeof Link> & {
  variant?: ButtonVariant;
  isFullWidth?: boolean;
};
