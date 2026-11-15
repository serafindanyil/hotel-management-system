import type { FieldLabelProps } from '@/shared/types';

import { Label } from './label';

export const FieldLabel = ({ isRequired = false, children, ...props }: FieldLabelProps) => (
  <Label {...props}>
    <span>
      {children}
      {isRequired && (
        <span aria-hidden="true" className="text-destructive">
          *
        </span>
      )}
    </span>
  </Label>
);
