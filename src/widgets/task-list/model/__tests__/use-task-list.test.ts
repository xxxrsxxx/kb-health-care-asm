import { server } from '@/mocks/server';
import { renderHook, waitFor } from '@testing-library/react';
import { HttpResponse, http } from 'msw';
import { describe, expect, it, vi } from 'vitest';

import { useAuthStore } from '@/entities/user/auth-store';

import { createWrapper } from '@/shared/config/test-utils';

import { useTaskList } from '../use-task-list';

// 라우터 모킹
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
  }),
}));

describe('useTaskList 모델 (비즈니스 로직)', () => {
  it('테스크 목록을 성공적으로 가져와야 한다', async () => {
    // 1. 인증 토큰 설정 (401 에러 방지)
    useAuthStore.setState({
      accessToken: 'test-token',
      refreshToken: 'test-refresh',
    });

    // 2. 핸들러 오버라이드 (랜덤 400 에러 제거 및 결정적 데이터 반환)
    server.use(
      http.get('/api/task', () => {
        return HttpResponse.json([
          { id: 1, title: 'Test Task 1', status: 'TODO' },
        ]);
      })
    );

    const { result } = renderHook(() => useTaskList(), {
      wrapper: createWrapper(),
    });

    // 데이터 로드 대기 (Suspense 해결)
    await waitFor(() => {
      expect(result.current).not.toBeNull();
      expect(result.current?.tasks.length).toBeGreaterThan(0);
    });

    const tasks = result.current.tasks;
    expect(tasks[0]).toHaveProperty('title');
    expect(tasks[0].title).toBe('Test Task 1');
  });
});
