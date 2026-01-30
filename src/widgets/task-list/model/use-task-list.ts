import { useEffect, useState } from 'react';

import { useRouter } from 'next/navigation';

import { useQueryClient } from '@tanstack/react-query';

import { taskKeys, useInfiniteTasks } from '@/entities/task/queries';

export function useTaskList() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    status,
    error,
  } = useInfiniteTasks();

  const router = useRouter();
  const queryClient = useQueryClient();
  const [errorModalOpen, setErrorModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    // 400 에러 감지 (모달)
    if (error && (error as any).response?.status === 400) {
      setErrorMessage(
        (error as any).response?.data?.errorMessage || '오류가 발생했습니다.'
      );
      setErrorModalOpen(true);
    } else if (error && (error as any).response?.status === 401) {
      // 401 에러 감지 (로그인 리다이렉트)
      const returnUrl = encodeURIComponent('/task');
      router.push(`/sign-in?returnUrl=${returnUrl}`);
    }
  }, [error, router]);

  useEffect(() => {
    if (errorModalOpen) {
      queryClient.cancelQueries({ queryKey: taskKeys.lists() });
    }
  }, [errorModalOpen, queryClient]);

  const handleRefresh = () => {
    setErrorModalOpen(false);
    queryClient.resetQueries({ queryKey: taskKeys.lists() }); // 부분 새로고침 (목록)
  };

  const handleTaskClick = (id: number) => {
    router.push(`/task/${id}`);
  };

  const tasks = data?.pages.flatMap((page) => page) || [];

  return {
    tasks,
    status,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    errorModalOpen,
    errorMessage,
    setErrorModalOpen,
    handleRefresh,
    handleTaskClick,
  };
}
