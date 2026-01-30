import { useQuery } from '@tanstack/react-query';

import { useAuthStore } from '@/entities/user/auth-store';
import { User } from '@/entities/user/model';

import { apiClient } from '@/shared/api/client';

export function useUserProfile() {
  const { isAuthenticated } = useAuthStore();

  const { data: user, isLoading } = useQuery({
    queryKey: ['user'],
    queryFn: async () => {
      const response = await apiClient.get<User>('/user');
      return response.data;
    },
    enabled: isAuthenticated(),
  });

  return {
    user,
    isLoading,
  };
}
