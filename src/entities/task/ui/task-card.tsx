import { cn } from '@/shared/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';

import { Task } from '../model';

interface TaskCardProps {
  task: Task;
  onClick?: () => void;
}

export function TaskCard({ task, onClick }: TaskCardProps) {
  return (
    <Card
      className={cn(
        'cursor-pointer transition-all hover:shadow-md active:scale-95',
        task.status === 'DONE' && 'bg-gray-50 opacity-60'
      )}
      onClick={onClick}
    >
      <CardHeader className="pb-2">
        <CardTitle
          className={cn(
            'text-lg',
            task.status === 'DONE' &&
              'text-[var(--color-disabled)] line-through'
          )}
        >
          {task.title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="line-clamp-2 text-sm text-[var(--color-foreground)]">
          {task.memo}
        </p>
      </CardContent>
    </Card>
  );
}
