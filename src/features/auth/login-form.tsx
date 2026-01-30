'use client';

import { useLoginForm } from './model/use-login-form';
import { LoginFormView } from './ui/login-form-view';

export function LoginForm() {
  const { form, onSubmit, errorModalOpen, errorMessage, setErrorModalOpen } =
    useLoginForm();

  // Subscribe to form state changes explicitly to trigger re-renders
  const { isValid, isSubmitting, errors } = form.formState;

  return (
    <LoginFormView
      form={form}
      onSubmit={onSubmit}
      errorModalOpen={errorModalOpen}
      errorMessage={errorMessage}
      onErrorModalClose={setErrorModalOpen}
      isValid={isValid}
      isSubmitting={isSubmitting}
      errors={errors}
    />
  );
}
