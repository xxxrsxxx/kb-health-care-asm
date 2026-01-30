import { useRouter } from 'next/navigation';

import { useSuspenseQuery } from '@tanstack/react-query';

import { apiClient } from '@/shared/api/client';

interface DashboardStats {
  numOfTask: number;
  numOfRestTask: number;
  numOfDoneTask: number;
}

export function useDashboard() {
  const router = useRouter();

  const { data: stats } = useSuspenseQuery({
    queryKey: ['dashboard'],
    queryFn: async () => {
      const response = await apiClient.get<DashboardStats>('/dashboard');
      return response.data;
    },
    retry: false,
  });

  return {
    stats,
  };
}
