import { server } from '@/mocks/server';
import { act, renderHook, waitFor } from '@testing-library/react';
import { HttpResponse, http } from 'msw';
import { describe, expect, it, vi } from 'vitest';

import { createWrapper } from '@/shared/config/test-utils';

import { useLoginForm } from '../use-login-form';

// Mock Router
const pushMock = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: pushMock,
  }),
}));

describe('useLoginForm 모델 (비즈니스 로직)', () => {
  it('400 에러 발생 시 에러 상태를 설정해야 한다', async () => {
    // 클라이언트 측 유효성 검사가 처리하겠지만, 서버 에러 응답 테스트
    server.use(
      http.post('/api/sign-in', () => {
        return HttpResponse.json(
          { errorMessage: 'Server Error' },
          { status: 400 }
        );
      })
    );

    const { result } = renderHook(() => useLoginForm(), {
      wrapper: createWrapper(),
    });

    await act(async () => {
      await result.current.onSubmit({
        email: 'test@example.com',
        password: 'password123',
      });
    });

    expect(result.current.errorModalOpen).toBe(true);
    expect(result.current.errorMessage).toBe('Server Error');
  });

  it('로그인 성공 시 홈으로 리다이렉트되어야 한다', async () => {
    // mocks/handlers.ts의 기본 핸들러는 성공을 반환하지만, 명확성을 위해 강제 설정
    server.use(
      http.post('/api/sign-in', () => {
        return HttpResponse.json({
          accessToken: 'mock',
          refreshToken: 'mock',
        });
      })
    );

    const { result } = renderHook(() => useLoginForm(), {
      wrapper: createWrapper(),
    });

    await act(async () => {
      await result.current.onSubmit({
        email: 'valid@example.com',
        password: 'password123',
      });
    });

    expect(pushMock).toHaveBeenCalledWith('/');
  });
});
