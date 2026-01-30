import { FieldErrors, UseFormReturn } from 'react-hook-form';

import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import {
  Modal,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from '@/shared/ui/modal';

import { LoginFormData } from '../model/use-login-form';

interface LoginFormViewProps {
  form: UseFormReturn<LoginFormData>;
  onSubmit: (data: LoginFormData) => Promise<void>;
  errorModalOpen: boolean;
  errorMessage: string;
  onErrorModalClose: (open: boolean) => void;
  isValid: boolean;
  isSubmitting: boolean;
  errors: FieldErrors<LoginFormData>;
}

export function LoginFormView({
  form,
  onSubmit,
  errorModalOpen,
  errorMessage,
  onErrorModalClose,
  isValid,
  isSubmitting,
  errors,
}: LoginFormViewProps) {
  const { register, handleSubmit } = form;

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-sm space-y-6"
      >
        <div className="space-y-2">
          <label className="text-sm leading-none font-medium" htmlFor="email">
            Email
          </label>
          <Input
            id="email"
            placeholder="example@email.com"
            {...register('email')}
            aria-invalid={!!errors.email}
          />
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label
            className="text-sm leading-none font-medium"
            htmlFor="password"
          >
            비밀번호
          </label>
          <Input
            id="password"
            type="password"
            placeholder="8~24자, 영문/한글/숫자"
            {...register('password')}
            aria-invalid={!!errors.password}
          />
          {errors.password && (
            <p className="text-sm text-red-500">{errors.password.message}</p>
          )}
        </div>

        <Button
          type="submit"
          className="w-full"
          disabled={!isValid || isSubmitting}
        >
          {isSubmitting ? '로그인 중...' : '제출'}
        </Button>
      </form>

      <Modal open={errorModalOpen} onOpenChange={onErrorModalClose}>
        <ModalContent>
          <ModalHeader>
            <ModalTitle>로그인 오류</ModalTitle>
            <ModalDescription>{errorMessage}</ModalDescription>
          </ModalHeader>
          <ModalFooter>
            <Button className="w-full" onClick={() => onErrorModalClose(false)}>
              확인
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}
