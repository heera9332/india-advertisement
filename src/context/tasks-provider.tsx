"use client"

import * as React from "react"
import {
  tasks as initialTasks,
  type Task,
  type TaskStatus,
  type TaskComment,
  type TaskSubtask,
  type TaskActivity,
} from "@/data/tasks"

interface TasksContextType {
  tasks: Task[]
  getTask: (id: string) => Task | undefined
  updateTask: (id: string, updates: Partial<Task>) => void
  createTask: (taskData: Partial<Task> & { title: string }) => Task
  deleteTask: (id: string) => void
  bulkUpdateStatus: (taskIds: string[], status: TaskStatus) => void
  bulkUpdateTasks: (taskIds: string[], updates: Partial<Task>) => void
  bulkDeleteTasks: (taskIds: string[]) => void
  moveTask: (taskId: string, newStatus: TaskStatus, newIndex?: number) => boolean
  reorderTasks: (newTasks: Task[]) => void
  toggleSubtask: (taskId: string, subtaskId: string) => void
  addSubtask: (taskId: string, title: string) => void
  deleteSubtask: (taskId: string, subtaskId: string) => void
  addComment: (
    taskId: string,
    comment: { authorName: string; authorAvatar?: string; content: string }
  ) => void
  resetToDefault: () => void
}

const TasksContext = React.createContext<TasksContextType | undefined>(undefined)

const TASKS_STORAGE_KEY = "admin_tasks_list_v2"

let memoryTasks: Task[] = initialTasks as Task[]
let isInitialized = false

function initStorage() {
  if (isInitialized || typeof window === "undefined") return
  try {
    const saved = localStorage.getItem(TASKS_STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed) && parsed.length > 0) {
        memoryTasks = parsed
      }
    } else {
      // If no v2 key, check if older key exists, or seed with initialTasks
      memoryTasks = initialTasks as Task[]
      localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(memoryTasks))
    }
  } catch {
    // Ignore localStorage errors
  }
  isInitialized = true
}

const listeners = new Set<() => void>()

function subscribe(callback: () => void) {
  listeners.add(callback)
  return () => {
    listeners.delete(callback)
  }
}

function notify() {
  listeners.forEach((l) => l())
}

function persistTasks(tasks: Task[]) {
  memoryTasks = tasks
  notify()
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks))
    } catch {
      // Ignore write errors
    }
  }
}

function generateTaskId(): string {
  return `TASK-${Math.floor(100 + Math.random() * 900)}`
}

export function TasksProvider({ children }: { children: React.ReactNode }) {
  React.useEffect(() => {
    initStorage()
    notify()
  }, [])

  const tasks = React.useSyncExternalStore(
    subscribe,
    () => {
      initStorage()
      return memoryTasks
    },
    () => initialTasks as Task[]
  )

  const getTask = React.useCallback(
    (id: string) => tasks.find((t) => t.id === id),
    [tasks]
  )

  const updateTask = React.useCallback(
    (id: string, updates: Partial<Task>) => {
      const updated = tasks.map((t) => {
        if (t.id !== id) return t
        const newActivity: TaskActivity[] = [...(t.activity || [])]
        if (updates.status && updates.status !== t.status) {
          newActivity.unshift({
            id: `act-${Date.now()}`,
            action: "status_changed",
            userName: "You",
            timestamp: new Date().toISOString(),
            details: `Status changed to ${updates.status}`,
          })
        }
        if (updates.assignedTo !== undefined && updates.assignedTo !== t.assignedTo) {
          newActivity.unshift({
            id: `act-${Date.now()}`,
            action: "assigned",
            userName: "You",
            timestamp: new Date().toISOString(),
            details: updates.assignedTo ? `Reassigned` : `Unassigned`,
          })
        }
        return {
          ...t,
          ...updates,
          activity: newActivity,
        }
      })
      persistTasks(updated)
    },
    [tasks]
  )

  const createTask = React.useCallback(
    (taskData: Partial<Task> & { title: string }) => {
      const newTask: Task = {
        id: taskData.id || generateTaskId(),
        status: taskData.status || "todo",
        priority: taskData.priority || "medium",
        label: taskData.label || "feature",
        assignedTo: taskData.assignedTo || null,
        reportedTo: taskData.reportedTo || null,
        projectId: taskData.projectId || taskData.project || null,
        project: taskData.project || taskData.projectId || null,
        content: taskData.content || "",
        dueDate: taskData.dueDate || null,
        tags: taskData.tags || [],
        commentsCount: 0,
        attachmentsCount: 0,
        subtasks: taskData.subtasks || [],
        activity: [
          {
            id: `act-${Date.now()}`,
            action: "created",
            userName: "You",
            timestamp: new Date().toISOString(),
          },
        ],
        ...taskData,
        title: taskData.title.trim(),
      }
      persistTasks([newTask, ...tasks])
      return newTask
    },
    [tasks]
  )

  const deleteTask = React.useCallback(
    (id: string) => {
      persistTasks(tasks.filter((t) => t.id !== id))
    },
    [tasks]
  )

  const bulkUpdateStatus = React.useCallback(
    (taskIds: string[], status: TaskStatus) => {
      const updated = tasks.map((t) =>
        taskIds.includes(t.id) ? { ...t, status } : t
      )
      persistTasks(updated)
    },
    [tasks]
  )

  const bulkUpdateTasks = React.useCallback(
    (taskIds: string[], updates: Partial<Task>) => {
      const updated = tasks.map((t) =>
        taskIds.includes(t.id) ? { ...t, ...updates } : t
      )
      persistTasks(updated)
    },
    [tasks]
  )

  const bulkDeleteTasks = React.useCallback(
    (taskIds: string[]) => {
      persistTasks(tasks.filter((t) => !taskIds.includes(t.id)))
    },
    [tasks]
  )

  const moveTask = React.useCallback(
    (taskId: string, newStatus: TaskStatus, newIndex?: number): boolean => {
      const taskIndex = tasks.findIndex((t) => t.id === taskId)
      if (taskIndex === -1) return false

      const currentTask = tasks[taskIndex]
      const oldStatus = currentTask.status

      // Extract task
      const updatedTasks = [...tasks]
      const [moved] = updatedTasks.splice(taskIndex, 1)

      const updatedMoved: Task = {
        ...moved,
        status: newStatus,
        activity: [
          ...(moved.activity || []),
          {
            id: `act-${Date.now()}`,
            action: "status_changed",
            userName: "You",
            timestamp: new Date().toISOString(),
            details: `Moved from ${oldStatus} to ${newStatus}`,
          },
        ],
      }

      if (newIndex !== undefined && newIndex >= 0) {
        // Find position relative to tasks with target status
        const targetTasksIndices: number[] = []
        updatedTasks.forEach((t, idx) => {
          if (t.status === newStatus) targetTasksIndices.push(idx)
        })

        if (newIndex < targetTasksIndices.length) {
          const insertAt = targetTasksIndices[newIndex]
          updatedTasks.splice(insertAt, 0, updatedMoved)
        } else {
          // Put at end of target status or end of list
          const lastTargetIdx =
            targetTasksIndices.length > 0
              ? targetTasksIndices[targetTasksIndices.length - 1] + 1
              : updatedTasks.length
          updatedTasks.splice(lastTargetIdx, 0, updatedMoved)
        }
      } else {
        // Insert at beginning of target status
        const firstTargetIdx = updatedTasks.findIndex((t) => t.status === newStatus)
        if (firstTargetIdx !== -1) {
          updatedTasks.splice(firstTargetIdx, 0, updatedMoved)
        } else {
          updatedTasks.unshift(updatedMoved)
        }
      }

      persistTasks(updatedTasks)
      return true
    },
    [tasks]
  )

  const reorderTasks = React.useCallback((newTasks: Task[]) => {
    persistTasks(newTasks)
  }, [])

  const toggleSubtask = React.useCallback(
    (taskId: string, subtaskId: string) => {
      const updated = tasks.map((t) => {
        if (t.id !== taskId || !t.subtasks) return t
        const newSubtasks = t.subtasks.map((st) =>
          st.id === subtaskId ? { ...st, completed: !st.completed } : st
        )
        return { ...t, subtasks: newSubtasks }
      })
      persistTasks(updated)
    },
    [tasks]
  )

  const addSubtask = React.useCallback(
    (taskId: string, title: string) => {
      if (!title.trim()) return
      const updated = tasks.map((t) => {
        if (t.id !== taskId) return t
        const newSubtask: TaskSubtask = {
          id: `st-${Date.now()}`,
          title: title.trim(),
          completed: false,
        }
        return {
          ...t,
          subtasks: [...(t.subtasks || []), newSubtask],
        }
      })
      persistTasks(updated)
    },
    [tasks]
  )

  const deleteSubtask = React.useCallback(
    (taskId: string, subtaskId: string) => {
      const updated = tasks.map((t) => {
        if (t.id !== taskId || !t.subtasks) return t
        return {
          ...t,
          subtasks: t.subtasks.filter((st) => st.id !== subtaskId),
        }
      })
      persistTasks(updated)
    },
    [tasks]
  )

  const addComment = React.useCallback(
    (
      taskId: string,
      comment: { authorName: string; authorAvatar?: string; content: string }
    ) => {
      if (!comment.content.trim()) return
      const updated = tasks.map((t) => {
        if (t.id !== taskId) return t
        const newComment: TaskComment = {
          id: `c-${Date.now()}`,
          authorName: comment.authorName,
          authorAvatar: comment.authorAvatar,
          content: comment.content.trim(),
          createdAt: new Date().toISOString(),
        }
        const comments = [...(t.comments || []), newComment]
        return {
          ...t,
          comments,
          commentsCount: comments.length,
        }
      })
      persistTasks(updated)
    },
    [tasks]
  )

  const resetToDefault = React.useCallback(() => {
    persistTasks(initialTasks as Task[])
  }, [])

  const value = React.useMemo(
    () => ({
      tasks,
      getTask,
      updateTask,
      createTask,
      deleteTask,
      bulkUpdateStatus,
      bulkUpdateTasks,
      bulkDeleteTasks,
      moveTask,
      reorderTasks,
      toggleSubtask,
      addSubtask,
      deleteSubtask,
      addComment,
      resetToDefault,
    }),
    [
      tasks,
      getTask,
      updateTask,
      createTask,
      deleteTask,
      bulkUpdateStatus,
      bulkUpdateTasks,
      bulkDeleteTasks,
      moveTask,
      reorderTasks,
      toggleSubtask,
      addSubtask,
      deleteSubtask,
      addComment,
      resetToDefault,
    ]
  )

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>
}

export function useTasks() {
  const context = React.useContext(TasksContext)
  if (!context) {
    throw new Error("useTasks must be used within a TasksProvider")
  }
  return context
}
