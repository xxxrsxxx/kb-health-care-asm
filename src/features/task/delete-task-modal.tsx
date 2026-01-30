'use client';

import { useState } from 'react';

import { useRouter } from 'next/navigation';

import { useDeleteTask } from '@/entities/task/queries';

import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import {
  Modal,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from '@/shared/ui/modal';

interface DeleteTaskModalProps {
  taskId: number;
  isOpen: boolean;
  onClose: () => void;
}

export function DeleteTaskModal({
  taskId,
  isOpen,
  onClose,
}: DeleteTaskModalProps) {
  const [inputValue, setInputValue] = useState('');
  const router = useRouter();
  const deleteTaskMutation = useDeleteTask();

  const handleDelete = async () => {
    if (Number(inputValue) === taskId) {
      try {
        await deleteTaskMutation.mutateAsync(taskId);
        router.push('/task'); // Redirect to list
      } catch (e) {
        console.error('Failed to delete', e);
        // Fallback or error handling
        router.push('/task');
      }
    }
  };

  const isMatch = Number(inputValue) === taskId;

  return (
    <Modal open={isOpen} onOpenChange={onClose}>
      <ModalContent>
        <ModalHeader>
          <ModalTitle>할 일 삭제</ModalTitle>
          <ModalDescription>{`삭제하려면 할 일 ID "${taskId}"를 입력하세요.`}</ModalDescription>
        </ModalHeader>
        <div className="space-y-2 py-4">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="ID 입력"
          />
        </div>
        <ModalFooter>
          <div className="flex w-full justify-end space-x-2">
            <Button variant="outline" onClick={onClose}>
              취소
            </Button>
            <Button
              variant="destructive"
              disabled={!isMatch || deleteTaskMutation.isPending}
              onClick={handleDelete}
            >
              {deleteTaskMutation.isPending ? '삭제 중...' : '제출'}
            </Button>
          </div>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
