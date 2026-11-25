import type { SaveButtonProps } from '@/shared/types';

import { SaveIcon } from 'lucide-react';

import { SAVE_COPY } from '@/shared/config';

import { Button } from './button';
import { Spinner } from './spinner';

export const SaveButton = ({
  isLoading = false,
  disabled,
  children,
  ...props
}: SaveButtonProps) => (
  <Button {...props} type="submit" disabled={Boolean(disabled) || isLoading}>
    {isLoading ? <Spinner data-icon="inline-start" /> : <SaveIcon />}
    {children ?? SAVE_COPY.save}
  </Button>
);
