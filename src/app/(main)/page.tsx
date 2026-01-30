import { Suspense } from 'react';

import { Dashboard } from '@/widgets/dashboard/ui/dashboard';

import { Loading } from '@/shared/ui/loading';
import { QueryErrorBoundary } from '@/shared/ui/query-error-boundary';

export default function DashboardPage() {
  return (
    <QueryErrorBoundary>
      <Suspense fallback={<Loading />}>
        <Dashboard />
      </Suspense>
    </QueryErrorBoundary>
  );
}
