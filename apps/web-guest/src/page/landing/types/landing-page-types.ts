import type { RoomCategory } from '@/entities/room';
import type { SessionStatus } from '@/entities/user';

export type CategoryCardState = 'loading' | 'error' | 'onSale' | 'comingSoon';

export type CategoryStart = { amountMinor: number; photoUrl?: string };

export type CategoryStarts = Partial<Record<RoomCategory, CategoryStart>>;

export type CategoryCardProps = {
  category: RoomCategory;
  state: CategoryCardState;
  start?: CategoryStart;
};

export type PriceLineProps = { state: CategoryCardState; amountMinor?: number };

export type BonusActionProps = { status: SessionStatus };
