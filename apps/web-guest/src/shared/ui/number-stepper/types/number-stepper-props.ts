export type NumberStepperProps = {
  label: string;
  stepLabels: { decrease: string; increase: string };
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
  formatValue?: (value: number) => string;
};
