import { Suspense } from 'react';

import { TaskList } from '@/widgets/task-list/ui/task-list';
import { TaskListErrorFallback } from '@/widgets/task-list/ui/task-list-error-fallback';

import { Loading } from '@/shared/ui/loading';
import { QueryErrorBoundary } from '@/shared/ui/query-error-boundary';
import { Text } from '@/shared/ui/text';

export default function TaskListPage() {
  return (
    <div className="space-y-6">
      <Text as="h2" size="2xl" weight="bold" className="tracking-tight">
        할 일
      </Text>
      <QueryErrorBoundary fallback={TaskListErrorFallback}>
        <Suspense fallback={<Loading />}>
          <TaskList />
        </Suspense>
      </QueryErrorBoundary>
    </div>
  );
}
