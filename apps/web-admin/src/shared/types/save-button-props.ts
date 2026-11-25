import type { ComponentProps } from 'react';

export type SaveButtonProps = Omit<ComponentProps<'button'>, 'type'> & {
  isLoading?: boolean;
};
