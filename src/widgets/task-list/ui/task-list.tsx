'use client';

import { useTaskList } from '../model/use-task-list';
import { TaskListView } from './task-list-view';

export function TaskList() {
  const {
    tasks,
    status,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    errorModalOpen,
    errorMessage,
    setErrorModalOpen,
    handleRefresh,
    handleTaskClick,
  } = useTaskList();

  return (
    <TaskListView
      tasks={tasks}
      status={status}
      isFetchingNextPage={isFetchingNextPage}
      hasNextPage={hasNextPage}
      fetchNextPage={fetchNextPage}
      errorModalOpen={errorModalOpen}
      errorMessage={errorMessage}
      onCloseErrorModal={setErrorModalOpen}
      onRefresh={handleRefresh}
      onTaskClick={handleTaskClick}
    />
  );
}
