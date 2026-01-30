'use client';

import { useTaskDetailView } from '../model/use-task-detail-view';
import { TaskDetailView } from './task-detail-view';

interface TaskDetailContainerProps {
  taskId: number;
}

export function TaskDetail({ taskId }: TaskDetailContainerProps) {
  const {
    task,
    isDeleteModalOpen,
    handleBack,
    handleOpenDeleteModal,
    handleCloseDeleteModal,
  } = useTaskDetailView(taskId);

  return (
    <TaskDetailView
      taskId={taskId}
      task={task}
      isDeleteModalOpen={isDeleteModalOpen}
      onBack={handleBack}
      onOpenDeleteModal={handleOpenDeleteModal}
      onCloseDeleteModal={handleCloseDeleteModal}
    />
  );
}
