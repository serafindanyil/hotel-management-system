import type { ReactNode } from 'react';

import type { PageHeading } from '@/shared/types';

export type RoomPageFrameProps = PageHeading & { children: ReactNode };

export type EditRoomPageProps = { roomId: string };
