import Link from 'next/link';

import type { CategoryCardProps } from '../types/landing-page-types';

import { buildRoomsHref } from '@/features/filter-rooms';
import { cn } from '@/shared/lib';

import { CategoryCardBody } from './category-card-body';

const CARD_CLASS = 'group relative block aspect-[4/3] overflow-hidden bg-dark-100';
const LINK_CLASS =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300';

export const CategoryCard = (props: CategoryCardProps) => {
  if (props.state === 'comingSoon') {
    return (
      <div className={CARD_CLASS}>
        <CategoryCardBody {...props} />
      </div>
    );
  }

  return (
    <Link
      href={buildRoomsHref({ category: props.category })}
      className={cn(CARD_CLASS, LINK_CLASS)}
    >
      <CategoryCardBody {...props} />
    </Link>
  );
};
