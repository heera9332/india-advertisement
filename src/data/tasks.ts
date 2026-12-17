import tasksData from "./tasks.json";

export type TaskStatus =
  | "backlog"
  | "todo"
  | "in progress"
  | "in review"
  | "done"
  | "canceled";

export type TaskPriority = "low" | "medium" | "high" | "urgent";

export type TaskLabel =
  | "bug"
  | "feature"
  | "documentation"
  | "design"
  | "improvement";

export interface TaskSubtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface TaskComment {
  id: string;
  authorId?: string;
  authorName: string;
  authorAvatar?: string;
  content: string;
  createdAt: string;
}

export interface TaskActivity {
  id: string;
  action: string;
  userName: string;
  timestamp: string;
  details?: string;
}

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  label: TaskLabel;
  priority: TaskPriority;
  content?: string;
  assignedTo?: string | null;
  reportedTo?: string | null;
  projectId?: string | null;
  project?: string | null;
  dueDate?: string | null;
  tags?: string[];
  commentsCount?: number;
  comments?: TaskComment[];
  attachmentsCount?: number;
  subtasks?: TaskSubtask[];
  activity?: TaskActivity[];
  order?: number;
}

export const tasks = tasksData.tasks as Task[];
export const tasksDataList = tasks;
