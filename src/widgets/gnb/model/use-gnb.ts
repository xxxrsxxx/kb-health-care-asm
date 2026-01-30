import { useEffect, useState } from 'react';

import { usePathname, useRouter } from 'next/navigation';

import { useQueryClient } from '@tanstack/react-query';
import { Home, ListTodo, LogIn, User } from 'lucide-react';

import { useAuthStore } from '@/entities/user/auth-store';

export function useGNB() {
  const pathname = usePathname();
  const router = useRouter();
  const queryClient = useQueryClient();
  const accessToken = useAuthStore((state) => state.accessToken);
  const setTokens = useAuthStore((state) => state.setTokens);

  // Hydration Mismatch 방지
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  // 로그아웃 시 Query 캐시 초기화
  // (enabled: !!token 옵션이 적용된 컴포넌트들을 고려하여 토큰 삭제 전 수행)
  useEffect(() => {
    if (mounted && !accessToken) {
      queryClient.removeQueries();
      queryClient.cancelQueries();
      if (typeof window !== 'undefined') {
        localStorage.removeItem('REACT_QUERY_OFFLINE_CACHE');
      }
    }
  }, [accessToken, mounted, queryClient]);

  const isAuth = mounted && !!accessToken;

  const handleLogout = () => {
    setTokens(null, null);
    router.push('/sign-in');
  };

  const navItems = [
    { href: '/', label: '대시보드', icon: Home },
    { href: '/task', label: '할 일', icon: ListTodo },
  ];

  const authItem = isAuth
    ? { href: '/user', label: '회원정보', icon: User }
    : { href: '/sign-in', label: '로그인', icon: LogIn };

  return {
    pathname,
    isAuth,
    navItems,
    authItem,
    handleLogout,
  };
}
