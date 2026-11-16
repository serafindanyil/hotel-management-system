'use client';

import { LANDING_PAGE_COPY as COPY } from '../config/landing-page-copy';
import { useCategoryCards } from '../model/use-category-cards';
import { CategoryCard } from './category-card';

export const CategoriesSection = () => {
  const { state } = useCategoryCards();

  return (
    <section className="bg-surface-100 py-2xl">
      <div className="mx-auto flex max-w-container flex-col gap-lg px-margin-sm lg:gap-xl lg:px-margin">
        <div className="mx-auto flex max-w-intro flex-col gap-xs text-center lg:gap-sm">
          <h2 className="text-headline-md-sm font-semibold text-neutral-400 lg:text-headline-md lg:font-semibold">
            {COPY.categoriesTitle}
          </h2>
          <p className="text-body-lg text-neutral-300 lg:text-title-md">
            {COPY.categoriesSubtitle}
          </p>
        </div>
        <ul className="grid grid-cols-1 gap-md lg:grid-cols-3 lg:gap-gutter">
          {state.cards.map((card) => (
            <li key={card.category}>
              <CategoryCard {...card} />
            </li>
          ))}
        </ul>
        {state.isLoading && (
          <p role="status" className="sr-only">
            {COPY.categoriesLoading}
          </p>
        )}
      </div>
    </section>
  );
};
