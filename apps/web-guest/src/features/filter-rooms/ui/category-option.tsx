import type { CategoryOptionProps } from '../types/filter-props';

const OPTION_STYLES = {
  panel: {
    label:
      'inline-flex min-h-touch-target cursor-pointer items-center gap-sm text-body-md text-neutral-300',
    input:
      'size-5 shrink-0 cursor-pointer accent-primary-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300',
    text: '',
  },
  sheet: {
    label: 'cursor-pointer',
    input: 'peer sr-only',
    text: 'flex h-touch-target items-center justify-center rounded-sm border border-neutral-200 bg-surface-100 px-3 text-label-md text-neutral-300 transition-colors peer-checked:border-primary-300 peer-checked:bg-primary-300 peer-checked:text-surface-100 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary-300',
  },
} as const;

export const CategoryOption = ({ name, label, isChecked, layout, onSelect }: CategoryOptionProps) => {
  const styles = OPTION_STYLES[layout];

  return (
    <label className={styles.label}>
      <input
        type="radio"
        name={name}
        checked={isChecked}
        onChange={onSelect}
        className={styles.input}
      />
      <span className={styles.text}>{label}</span>
    </label>
  );
};
