export type FormFailure<TName extends string> = {
  fieldErrors: Partial<Record<TName, string>>;
  message?: string;
};
