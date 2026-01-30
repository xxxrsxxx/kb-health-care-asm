export type TaskStatus = 'TODO' | 'DONE';

export interface Task {
  id: number;
  title: string;
  memo: string;
  status: TaskStatus;
}

export interface TaskDetail extends Task {
  registerDatetime: string;
}

export const isTaskDone = (task: Task) => task.status === 'DONE';
