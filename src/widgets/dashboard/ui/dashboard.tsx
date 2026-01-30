'use client';

import { useEffect, useState } from 'react';

import { useAuthStore } from '@/entities/user/auth-store';

import { Loading } from '@/shared/ui/loading';

import { useDashboard } from '../model/use-dashboard';
import { DashboardView } from '../ui/dashboard-view';

export function Dashboard() {
  const { isAuthenticated } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Hydration 전이거나 인증되지 않은 경우 로딩/NULL 처리 (Layout에서 리다이렉트 처리됨)
  if (!mounted || !isAuthenticated()) {
    return <Loading />;
  }

  return <DashboardContent />;
}

function DashboardContent() {
  const { stats } = useDashboard();

  return <DashboardView stats={stats} />;
}
