import { ChevronLeft } from 'lucide-react';

import { DeleteTaskModal } from '@/features/task/delete-task-modal';

import { TaskDetail } from '@/entities/task/model';

import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

interface TaskDetailViewProps {
  taskId: number;
  task: TaskDetail;
  isDeleteModalOpen: boolean;
  onBack: () => void;
  onOpenDeleteModal: () => void;
  onCloseDeleteModal: () => void;
}

export function TaskDetailView({
  taskId,
  task,
  isDeleteModalOpen,
  onBack,
  onOpenDeleteModal,
  onCloseDeleteModal,
}: TaskDetailViewProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ChevronLeft size={24} />
        </Button>
        <Text as="h2" size="2xl" weight="bold" className="tracking-tight">
          상세 정보
        </Text>
      </div>

      <div className="space-y-4 rounded-lg border bg-white p-6 shadow-sm">
        <DetailItem label="제목">
          <Text as="p" size="xl" weight="semibold" className="mt-1">
            {task.title}
          </Text>
        </DetailItem>

        <DetailItem label="상태">
          <span
            className={cn(
              'mt-1 inline-block rounded-md px-2 py-1 text-xs font-bold',
              task.status === 'DONE'
                ? 'bg-green-100 text-green-700'
                : 'bg-blue-100 text-blue-700'
            )}
          >
            {task.status}
          </span>
        </DetailItem>

        <DetailItem label="메모">
          <Text
            as="p"
            className="mt-1 whitespace-pre-wrap text-[var(--color-foreground)]"
          >
            {task.memo}
          </Text>
        </DetailItem>

        <DetailItem label="등록일시">
          <Text
            as="p"
            size="sm"
            className="mt-1 text-[var(--color-foreground)]"
          >
            {new Date(task.registerDatetime).toLocaleString()}
          </Text>
        </DetailItem>
      </div>

      <div className="flex justify-end">
        <Button variant="destructive" onClick={onOpenDeleteModal}>
          삭제하기
        </Button>
      </div>

      <DeleteTaskModal
        taskId={taskId}
        isOpen={isDeleteModalOpen}
        onClose={onCloseDeleteModal}
      />
    </div>
  );
}

function DetailItem({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Text as="h3" size="sm" weight="medium" color="muted">
        {label}
      </Text>
      {children}
    </div>
  );
}
