import type { ReactNode } from 'react';

export type PageHeading = { title: string; description: string };

export type PageHeaderProps = PageHeading & { actions?: ReactNode };

export type SectionCardProps = { title: string; description?: string; children: ReactNode };
