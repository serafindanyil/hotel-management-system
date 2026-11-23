export type FieldControlOptions = { error?: string; isRequired?: boolean };

export type FieldControlProps = {
  id: string;
  'aria-invalid': boolean;
  'aria-describedby'?: string;
  'aria-required'?: boolean;
};

export type FieldControl = { id: string; errorId: string; control: FieldControlProps };
