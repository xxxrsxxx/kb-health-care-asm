import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
  useSuspenseInfiniteQuery,
  useSuspenseQuery,
} from '@tanstack/react-query';

import { useAuthStore } from '@/entities/user/auth-store';

import { apiClient } from '@/shared/api/client';

import { Task, TaskDetail } from './model';

export const taskKeys = {
  all: ['tasks'] as const,
  lists: () => [...taskKeys.all, 'list'] as const,
  list: (filter: string) => [...taskKeys.lists(), filter] as const,
  details: () => [...taskKeys.all, 'detail'] as const,
  detail: (id: number) => [...taskKeys.details(), id] as const,
};

// 태스크 목록 (무한 스크롤)
export function useInfiniteTasks() {
  const { isAuthenticated } = useAuthStore();
  return useSuspenseInfiniteQuery({
    queryKey: taskKeys.lists(),
    queryFn: async ({ pageParam = 1, signal }) => {
      const response = await apiClient.get<Task[]>('/task', {
        params: { page: pageParam },
        signal,
      });
      return response.data;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      // 다음 페이지 판별 (10개 미만 시 종료)
      return lastPage.length === 10 ? allPages.length + 1 : undefined;
    },
    retry: 2,
  });
}

// 태스크 상세 조회
export function useTaskDetail(id: number) {
  const { isAuthenticated } = useAuthStore();
  return useSuspenseQuery({
    queryKey: taskKeys.detail(id),
    queryFn: async ({ signal }) => {
      const response = await apiClient.get<TaskDetail>(`/task/${id}`, {
        signal,
      });
      return response.data;
    },
  });
}

// 태스크 삭제
export function useDeleteTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      await apiClient.delete(`/task/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: taskKeys.lists() });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}
