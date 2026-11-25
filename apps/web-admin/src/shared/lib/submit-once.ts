type SubmittableForm = { state: { isSubmitting: boolean }; handleSubmit: () => unknown };

export const submitOnce = (form: SubmittableForm): void => {
  if (!form.state.isSubmitting) void form.handleSubmit();
};
