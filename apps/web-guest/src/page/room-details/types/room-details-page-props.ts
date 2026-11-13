import type { MoneyResponse } from '@/shared/types';

export type RoomDetailsPageProps = { roomId: string };

export type RoomDetailsErrorProps = { reset: () => void };

export type RoomPricePanelProps = { nightlyPrice: MoneyResponse };
