import { useForm } from 'react-hook-form';

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { LoginFormData } from '../../model/use-login-form';
import { LoginFormView } from '../login-form-view';

// useForm 컨텍스트를 제공하기 위한 래퍼 컴포넌트
const TestWrapper = ({
  onSubmit,
}: {
  onSubmit: (data: LoginFormData) => Promise<void>;
}) => {
  const form = useForm<LoginFormData>({
    defaultValues: { email: '', password: '' },
    mode: 'onChange',
  });

  // 제어권을 위해 isValid/isSubmitting 수동 설정
  // 여기서는 폼 상태를 직접 전달합니다.
  // 상호작용을 제대로 테스트하기 위해, 래퍼 내부의 실제 훅 로직에 의존하는 것이 모든 것을 모킹하는 것보다 쉽다.

  return (
    <LoginFormView
      form={form}
      onSubmit={onSubmit}
      errorModalOpen={false}
      errorMessage=""
      onErrorModalClose={vi.fn()}
      isValid={form.formState.isValid}
      isSubmitting={form.formState.isSubmitting}
      errors={form.formState.errors}
    />
  );
};

describe('LoginFormView UI (로그인 화면)', () => {
  it('입력 필드들이 렌더링되어야 한다', () => {
    render(<TestWrapper onSubmit={vi.fn()} />);

    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/비밀번호/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /제출/i })).toBeInTheDocument();
  });

  it('유효한 폼 제출 시 onSubmit이 호출되어야 한다', async () => {
    const handleSubmit = vi.fn();
    const user = userEvent.setup();

    render(<TestWrapper onSubmit={handleSubmit} />);

    // 유효한 데이터 입력
    await user.type(screen.getByLabelText(/email/i), 'test@test.com');
    await user.type(screen.getByLabelText(/비밀번호/i), 'password123'); // > 8 chars

    // 유효성 검사 대기 - react-hook-form 상태 업데이트

    const submitBtn = screen.getByRole('button', { name: /제출/i });
    expect(submitBtn).toBeEnabled();

    await user.click(submitBtn);

    expect(handleSubmit).toHaveBeenCalled();
    expect(handleSubmit).toHaveBeenCalledWith(
      { email: 'test@test.com', password: 'password123' },
      expect.anything()
    );
  });
});
