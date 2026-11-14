import type { LandingIconProps } from '../types/landing-page-types';

import { LANDING_ICON_COMPONENTS } from '../config/landing-icons';

export const LandingIcon = ({ name, className }: LandingIconProps) => {
  const Component = LANDING_ICON_COMPONENTS[name];

  return <Component aria-hidden strokeWidth={1.5} className={className} />;
};
