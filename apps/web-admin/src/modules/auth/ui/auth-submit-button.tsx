import type { AuthSubmitButtonProps } from '../types/auth-ui-props';

import { Button, Spinner } from '@/shared/ui';

export const AuthSubmitButton = ({
  isBusy,
  isDisabled,
  label,
  busyLabel,
}: AuthSubmitButtonProps) => (
  <Button type="submit" className="mt-3 w-full" disabled={isDisabled}>
    {isBusy && <Spinner />}
    {isBusy ? busyLabel : label}
  </Button>
);
