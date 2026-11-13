import type { ICON_COMPONENTS } from '../config/icon-components';

export type IconName = keyof typeof ICON_COMPONENTS;

export type IconProps = { name: IconName; className?: string };
