import type { FilterGroupProps } from '../types/filter-props';

export const FilterGroup = ({ title, children }: FilterGroupProps) => (
  <fieldset className="flex flex-col gap-sm p-0">
    <legend className="mb-1 text-label-md text-neutral-400">{title}</legend>
    {children}
  </fieldset>
);
