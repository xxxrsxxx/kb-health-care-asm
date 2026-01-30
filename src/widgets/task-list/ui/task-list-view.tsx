import { useEffect, useRef, useState } from 'react';

import { useWindowVirtualizer } from '@tanstack/react-virtual';

import { Task } from '@/entities/task/model';
import { TaskCard } from '@/entities/task/ui/task-card';

import { Button } from '@/shared/ui/button';
import {
  Modal,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from '@/shared/ui/modal';

interface TaskListViewProps {
  tasks: Task[];
  status: 'pending' | 'error' | 'success';
  isFetchingNextPage: boolean;
  hasNextPage: boolean;
  fetchNextPage: () => void;
  errorModalOpen: boolean;
  errorMessage: string;
  onCloseErrorModal: (open: boolean) => void;
  onRefresh: () => void;
  onTaskClick: (id: number) => void;
}

export function TaskListView({
  tasks,
  status,
  isFetchingNextPage,
  hasNextPage,
  fetchNextPage,
  errorModalOpen,
  errorMessage,
  onCloseErrorModal,
  onRefresh,
  onTaskClick,
}: TaskListViewProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const [offsetTop, setOffsetTop] = useState(0);

  useEffect(() => {
    if (listRef.current) {
      setOffsetTop(listRef.current.offsetTop);
    }
  }, []);

  const virtualizer = useWindowVirtualizer({
    count: tasks.length,
    estimateSize: () => 100,
    overscan: 2,
    scrollMargin: offsetTop,
  });

  const virtualItems = virtualizer.getVirtualItems();

  useEffect(() => {
    const lastItem = virtualItems[virtualItems.length - 1];
    if (
      lastItem &&
      lastItem.index >= tasks.length - 1 &&
      hasNextPage &&
      !isFetchingNextPage
    ) {
      fetchNextPage();
    }
  }, [
    virtualItems,
    tasks.length,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  ]);

  if (status === 'pending') return <div className="p-4">Loading tasks...</div>;
  if (status === 'error' && !errorModalOpen) {
    if (tasks.length === 0)
      return <div className="p-4 text-red-500">Error loading tasks.</div>;
  }

  return (
    <>
      <div ref={listRef} className="pb-20">
        {tasks.length === 0 && (
          <div className="py-10 text-center text-[var(--color-disabled)]">
            할 일이 없습니다.
          </div>
        )}

        {tasks.length > 0 && (
          <div
            style={{
              height: `${virtualizer.getTotalSize()}px`,
              width: '100%',
              position: 'relative',
            }}
          >
            {virtualItems.map((virtualItem) => {
              const task = tasks[virtualItem.index];
              if (!task) return null;
              return (
                <div
                  key={`task${task.id}`}
                  data-index={virtualItem.index}
                  ref={virtualizer.measureElement}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    transform: `translateY(${virtualItem.start - virtualizer.options.scrollMargin}px)`,
                  }}
                >
                  <div className="pb-4">
                    <TaskCard
                      task={task}
                      onClick={() => onTaskClick(task.id)}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="flex h-10 items-center justify-center">
          {isFetchingNextPage && (
            <span className="text-sm text-[var(--color-disabled)]">
              Loading more...
            </span>
          )}
        </div>
      </div>

      <Modal open={errorModalOpen} onOpenChange={onCloseErrorModal}>
        <ModalContent>
          <ModalHeader>
            <ModalTitle>오류 발생</ModalTitle>
            <ModalDescription>{errorMessage}</ModalDescription>
          </ModalHeader>
          <ModalFooter>
            <Button className="w-full" onClick={onRefresh}>
              목록으로 돌아가기 (새로고침)
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}
