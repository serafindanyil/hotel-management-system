import type { NumberStepperProps } from '../types/number-stepper-props';

const STEP = 1;
const STEP_BUTTON_CLASS =
  'inline-flex size-touch-target items-center justify-center border border-neutral-200 bg-surface-100 text-title-md text-neutral-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300 disabled:text-neutral-200 lg:enabled:hover:bg-secondary-100';

const clampValue = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

export const NumberStepper = ({
  label,
  stepLabels,
  value,
  min,
  max,
  onChange,
  formatValue = String,
}: NumberStepperProps) => {
  const handleDecrease = (): void => onChange(clampValue(value - STEP, min, max));
  const handleIncrease = (): void => onChange(clampValue(value + STEP, min, max));

  return (
    <div role="group" aria-label={label} className="inline-flex items-center">
      <button
        type="button"
        aria-label={stepLabels.decrease}
        disabled={value <= min}
        onClick={handleDecrease}
        className={STEP_BUTTON_CLASS}
      >
        −
      </button>
      <output
        aria-live="polite"
        className="inline-flex h-touch-target min-w-touch-target items-center justify-center border-y border-neutral-200 bg-surface-100 px-3 text-body-md text-neutral-400"
      >
        {formatValue(value)}
      </output>
      <button
        type="button"
        aria-label={stepLabels.increase}
        disabled={value >= max}
        onClick={handleIncrease}
        className={STEP_BUTTON_CLASS}
      >
        +
      </button>
    </div>
  );
};
