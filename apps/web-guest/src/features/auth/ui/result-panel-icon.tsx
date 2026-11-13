import type { ResultPanelIconProps } from '../types/auth-ui-props';

import { CircleCheck, Mail } from 'lucide-react';

const ICON_COMPONENTS = {
  mail: Mail,
  check: CircleCheck,
} as const satisfies Record<ResultPanelIconProps['icon'], typeof Mail>;

export const ResultPanelIcon = ({ icon }: ResultPanelIconProps) => {
  const Component = ICON_COMPONENTS[icon];

  return <Component aria-hidden strokeWidth={1.5} className="size-10 text-primary-300" />;
};
