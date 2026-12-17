import {
  tasks,
  type Task,
  type TaskStatus,
  type TaskPriority,
  type TaskLabel,
  type TaskSubtask,
  type TaskComment,
  type TaskActivity,
} from "@/data/tasks";
import { usersDataList, type UserItem } from "@/data/users";
import { projects, type Project } from "@/data/projects";

export type {
  Task,
  TaskStatus,
  TaskPriority,
  TaskLabel,
  TaskSubtask,
  TaskComment,
  TaskActivity,
};
export const tasksData: Task[] = tasks as Task[];

export function getTaskUser(userId?: string | null): UserItem | null {
  if (!userId || userId === "unassigned") return null;
  return usersDataList.find((u) => u.id === userId) || null;
}

export function getUserDisplayName(userId?: string | null): string {
  const user = getTaskUser(userId);
  if (user) {
    return `${user.firstName} ${user.lastName}`.trim();
  }
  return userId && userId !== "unassigned" ? userId : "Unassigned";
}

export interface TaskUserOption {
  value: string;
  label: string;
  email: string;
  avatar?: string;
  role?: string;
}

export const taskUserOptions: TaskUserOption[] = [
  { value: "unassigned", label: "Unassigned", email: "" },
  ...usersDataList.map((u) => ({
    value: u.id,
    label: `${u.firstName} ${u.lastName}`,
    email: u.email,
    avatar: u.avatar,
    role: u.role,
  })),
];

export function getTaskProject(projectId?: string | null): Project | null {
  if (!projectId || projectId === "none") return null;
  return projects.find((p) => p.id === projectId) || null;
}

export function getProjectDisplayName(projectId?: string | null): string {
  const proj = getTaskProject(projectId);
  if (proj) {
    return proj.title;
  }
  return projectId && projectId !== "none" ? projectId : "No Project";
}

export interface TaskProjectOption {
  value: string;
  label: string;
  category?: string;
  status?: string;
}

export const taskProjectOptions: TaskProjectOption[] = [
  { value: "none", label: "No Project" },
  ...projects.map((p) => ({
    value: p.id,
    label: `${p.title} (${p.id})`,
    category: p.category,
    status: p.status,
  })),
];

export interface KanbanColumnConfig {
  id: TaskStatus;
  title: string;
  color: string;
  dotColor: string;
  badgeBg: string;
  badgeBorder: string;
  wipLimit?: number;
  visible: boolean;
}

export const DEFAULT_KANBAN_COLUMNS: KanbanColumnConfig[] = [
  {
    id: "backlog",
    title: "Backlog",
    color: "text-muted-foreground",
    dotColor: "bg-slate-400 dark:bg-slate-500",
    badgeBg: "bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300",
    badgeBorder: "border-slate-200 dark:border-slate-700",
    visible: true,
  },
  {
    id: "todo",
    title: "To Do",
    color: "text-sky-600 dark:text-sky-400",
    dotColor: "bg-sky-500",
    badgeBg: "bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300",
    badgeBorder: "border-sky-200 dark:border-sky-800",
    visible: true,
  },
  {
    id: "in progress",
    title: "In Progress",
    color: "text-amber-600 dark:text-amber-400",
    dotColor: "bg-amber-500",
    badgeBg: "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300",
    badgeBorder: "border-amber-200 dark:border-amber-800",
    wipLimit: 4,
    visible: true,
  },
  {
    id: "in review",
    title: "In Review",
    color: "text-purple-600 dark:text-purple-400",
    dotColor: "bg-purple-500",
    badgeBg: "bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300",
    badgeBorder: "border-purple-200 dark:border-purple-800",
    wipLimit: 3,
    visible: true,
  },
  {
    id: "done",
    title: "Done",
    color: "text-emerald-600 dark:text-emerald-400",
    dotColor: "bg-emerald-500",
    badgeBg: "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300",
    badgeBorder: "border-emerald-200 dark:border-emerald-800",
    visible: true,
  },
  {
    id: "canceled",
    title: "Canceled",
    color: "text-rose-600 dark:text-rose-400",
    dotColor: "bg-rose-500",
    badgeBg: "bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300",
    badgeBorder: "border-rose-200 dark:border-rose-800",
    visible: false,
  },
];
