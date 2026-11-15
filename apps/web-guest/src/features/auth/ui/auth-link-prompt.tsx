import type { AuthLinkPromptProps } from '../types/auth-ui-props';

import { TextLink } from '@/shared/ui';

export const AuthLinkPrompt = ({ prompt, label, href }: AuthLinkPromptProps) => (
  <p className="text-body-md text-neutral-300">
    {prompt}{' '}
    <TextLink href={href} className="font-medium text-primary-300">
      {label}
    </TextLink>
  </p>
);
