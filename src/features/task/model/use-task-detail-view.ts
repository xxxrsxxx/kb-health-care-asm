import { useState } from 'react';

import { useRouter } from 'next/navigation';

import { useTaskDetail } from '@/entities/task/queries';

export function useTaskDetailView(taskId: number) {
  const router = useRouter();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const { data: task } = useTaskDetail(taskId);

  const handleBack = () => router.back();
  const handleOpenDeleteModal = () => setIsDeleteModalOpen(true);
  const handleCloseDeleteModal = () => setIsDeleteModalOpen(false);

  return {
    task,
    isDeleteModalOpen,
    handleBack,
    handleOpenDeleteModal,
    handleCloseDeleteModal,
  };
}
