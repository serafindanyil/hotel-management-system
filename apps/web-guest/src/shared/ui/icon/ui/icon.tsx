import type { IconProps } from '../types/icon-props';

import { ICON_COMPONENTS, ICON_STROKE_WIDTH } from '../config/icon-components';

export const Icon = ({ name, className = 'size-5' }: IconProps) => {
  const Component = ICON_COMPONENTS[name];

  return <Component aria-hidden strokeWidth={ICON_STROKE_WIDTH} className={className} />;
};
