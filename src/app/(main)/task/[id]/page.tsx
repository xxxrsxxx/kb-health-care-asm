import { Suspense } from 'react';

import { TaskDetail } from '@/features/task/ui/task-detail';

import { Loading } from '@/shared/ui/loading';
import { QueryErrorBoundary } from '@/shared/ui/query-error-boundary';

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function TaskDetailPage({ params }: Props) {
  const { id } = await params;
  return (
    <QueryErrorBoundary>
      <Suspense fallback={<Loading />}>
        <TaskDetail taskId={Number(id)} />
      </Suspense>
    </QueryErrorBoundary>
  );
}
