import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { useRouter } from 'next/navigation';

import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import { useAuthStore } from '@/entities/user/auth-store';

import { apiClient } from '@/shared/api/client';

const loginSchema = z.object({
  email: z.string().email('이메일 형식이 올바르지 않습니다.'),
  password: z
    .string()
    .min(8, '비밀번호는 8자 이상이어야 합니다.')
    .max(24, '비밀번호는 24자 이하여야 합니다.')
    .regex(
      /^[a-zA-Z0-9\u3131-\uD79D]+$/,
      '영문, 한글, 숫자로만 구성되어야 합니다.'
    ),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export function useLoginForm() {
  const [errorModalOpen, setErrorModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const setTokens = useAuthStore((state) => state.setTokens);
  const router = useRouter();

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onChange',
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      const response = await apiClient.post('/sign-in', data);
      setTokens(response.data.accessToken, response.data.refreshToken);
      router.push('/');
    } catch (error: any) {
      const msg =
        error.response?.data?.errorMessage || '로그인 중 오류가 발생했습니다.';
      setErrorMessage(msg);
      setErrorModalOpen(true);
    }
  };

  return {
    form,
    onSubmit,
    errorModalOpen,
    errorMessage,
    setErrorModalOpen,
  };
}
