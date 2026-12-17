"use client"

import * as React from "react"
import { useTranslations } from "next-intl"
import {
  AlertCircle,
  ArrowDown,
  ArrowDownUp,
  ArrowRight,
  ArrowUp,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Circle,
  Clock,
  Eye,
  Filter,
  FilterX,
  Flame,
  FolderKanban,
  HelpCircle,
  Layers,
  Plus,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Tag,
  Trash2,
  User,
  X,
  XCircle,
} from "lucide-react"
import { isPast, isToday, isThisWeek } from "date-fns"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { AppDialog } from "@/components/app-dialog"
import { toast } from "@/components/ui/toast"
import { useRouter } from "@/i18n/routing"
import { useRBAC } from "@/context/rbac-provider"
import { useTasks } from "@/context/tasks-provider"
import { usersDataList } from "@/data/users"
import { projects } from "@/data/projects"

import {
  DEFAULT_KANBAN_COLUMNS,
  type KanbanColumnConfig,
  type Task,
  type TaskPriority,
  type TaskStatus,
  type TaskLabel,
} from "../../data/tasks"
import { KanbanColumn } from "./kanban-column"
import {
  CreateTaskDialog,
  QuickEditTaskDialog,
  ViewTaskSheet,
  DeleteTaskDialog,
} from "../tasks-dialogs"

const KANBAN_STORAGE_KEY = "admin_kanban_columns_v1"

type SwimlaneOption = "none" | "priority" | "label" | "assignee" | "project"
type SortOption =
  | "manual"
  | "priority-desc"
  | "priority-asc"
  | "dueDate"
  | "title"

interface KanbanBoardProps {
  initialData?: Task[]
}

export function KanbanBoard({ initialData }: KanbanBoardProps) {
  const t = useTranslations("tasks")
  const tCommon = useTranslations("common")
  const router = useRouter()

  // RBAC permissions check
  let canCreate = true
  let canUpdate = true
  let canDelete = true
  try {
    const rbac = useRBAC()
    canCreate = rbac.hasPermission("tasks:create")
    canUpdate = rbac.hasPermission("tasks:update")
    canDelete = rbac.hasPermission("tasks:delete")
  } catch {
    // fallback if no RBAC context (e.g. tests)
  }

  // Tasks context
  const {
    tasks,
    updateTask,
    createTask,
    deleteTask,
    moveTask,
    bulkUpdateStatus,
    bulkUpdateTasks,
    bulkDeleteTasks,
  } = useTasks()

  const allTasks = React.useMemo(() => {
    return tasks && tasks.length > 0 ? tasks : initialData || []
  }, [tasks, initialData])

  // Columns configuration state
  const [columns, setColumns] = React.useState<KanbanColumnConfig[]>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem(KANBAN_STORAGE_KEY)
        if (saved) {
          const parsed = JSON.parse(saved)
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed
          }
        }
      } catch {
        // ignore
      }
    }
    return DEFAULT_KANBAN_COLUMNS
  })

  // Persist columns to localStorage on change
  const updateColumns = React.useCallback(
    (updater: (prev: KanbanColumnConfig[]) => KanbanColumnConfig[]) => {
      setColumns((prev) => {
        const next = updater(prev)
        if (typeof window !== "undefined") {
          try {
            localStorage.setItem(KANBAN_STORAGE_KEY, JSON.stringify(next))
          } catch {
            // ignore
          }
        }
        return next
      })
    },
    []
  )

  const resetColumnsToDefault = React.useCallback(() => {
    setColumns(DEFAULT_KANBAN_COLUMNS)
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem(KANBAN_STORAGE_KEY)
      } catch {
        // ignore
      }
    }
    toast.add({
      title: "Columns Reset",
      description: "Kanban columns have been restored to defaults.",
    })
  }, [])

  // Filter & Search states
  const [searchQuery, setSearchQuery] = React.useState("")
  const [selectedAssignee, setSelectedAssignee] = React.useState<string>("all")
  const [selectedPriority, setSelectedPriority] = React.useState<string>("all")
  const [selectedLabel, setSelectedLabel] = React.useState<string>("all")
  const [selectedProject, setSelectedProject] = React.useState<string>("all")
  const [selectedDueDate, setSelectedDueDate] = React.useState<string>("all")
  const [swimlane, setSwimlane] = React.useState<SwimlaneOption>("none")
  const [sortBy, setSortBy] = React.useState<SortOption>("manual")

  // Multi-selection state
  const [selectedTaskIds, setSelectedTaskIds] = React.useState<string[]>([])

  // Dialog & Sheet states
  const [createOpen, setCreateOpen] = React.useState(false)
  const [createDefaultStatus, setCreateDefaultStatus] =
    React.useState<TaskStatus>("todo")
  const [selectedTask, setSelectedTask] = React.useState<Task | null>(null)
  const [quickEditingTask, setQuickEditingTask] = React.useState<Task | null>(
    null
  )
  const [deletingTask, setDeletingTask] = React.useState<Task | null>(null)
  const [bulkDeleteOpen, setBulkDeleteOpen] = React.useState(false)

  // Handlers for task lifecycle
  const handleOpenCreate = React.useCallback((status?: TaskStatus) => {
    setCreateDefaultStatus(status || "todo")
    setCreateOpen(true)
  }, [])

  const handleCreate = React.useCallback(
    (newTask: Task) => {
      createTask(newTask)
      toast.add({
        title: t("dialog.createTitle"),
        description: `Task "${newTask.id}" created successfully.`,
      })
    },
    [createTask, t]
  )

  const handleInlineCreate = React.useCallback(
    (title: string, status: TaskStatus) => {
      const created = createTask({ title, status })
      toast.add({
        title: t("dialog.createTitle"),
        description: `Task "${created.id}" added to ${status}.`,
      })
    },
    [createTask, t]
  )

  const handleUpdate = React.useCallback(
    (updatedTask: Task) => {
      updateTask(updatedTask.id, updatedTask)
      if (selectedTask?.id === updatedTask.id) {
        setSelectedTask(updatedTask)
      }
      toast.add({
        title: t("dialog.editTitle"),
        description: `Task "${updatedTask.id}" updated successfully.`,
      })
    },
    [updateTask, selectedTask, t]
  )

  const handleDelete = React.useCallback(
    (id: string) => {
      deleteTask(id)
      if (selectedTask?.id === id) setSelectedTask(null)
      setSelectedTaskIds((prev) => prev.filter((item) => item !== id))
      toast.add({
        title: t("actions.delete"),
        description: `Task "${id}" deleted successfully.`,
      })
    },
    [deleteTask, selectedTask, t]
  )

  const handleFullEdit = React.useCallback(
    (task: Task) => {
      router.push(`/dashboard/tasks/${task.id}`)
    },
    [router]
  )

  const handleDropTask = React.useCallback(
    (taskId: string, targetStatus: TaskStatus) => {
      if (!canUpdate) {
        toast.add({
          title: "Permission Denied",
          description: t("kanban.dragDisabled"),
        })
        return
      }
      const moved = moveTask(taskId, targetStatus)
      if (moved) {
        const colTitle =
          columns.find((c) => c.id === targetStatus)?.title || targetStatus
        toast.add({
          title: "Task Moved",
          description: `Task moved to "${colTitle}".`,
        })
      }
    },
    [canUpdate, moveTask, columns, t]
  )

  const handleToggleSelectTask = React.useCallback((taskId: string) => {
    setSelectedTaskIds((prev) =>
      prev.includes(taskId)
        ? prev.filter((id) => id !== taskId)
        : [...prev, taskId]
    )
  }, [])

  // Priority weight mapping for sorting
  const priorityWeight: Record<TaskPriority, number> = React.useMemo(
    () => ({
      urgent: 4,
      high: 3,
      medium: 2,
      low: 1,
    }),
    []
  )

  // Filter tasks based on all active controls
  const filteredTasks = React.useMemo(() => {
    return allTasks.filter((task) => {
      // 1. Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        const matchTitle = task.title.toLowerCase().includes(q)
        const matchId = task.id.toLowerCase().includes(q)
        const matchTags = task.tags?.some((tag) =>
          tag.toLowerCase().includes(q)
        )
        if (!matchTitle && !matchId && !matchTags) return false
      }

      // 2. Assignee Filter
      if (selectedAssignee !== "all") {
        if (selectedAssignee === "unassigned") {
          if (task.assignedTo && task.assignedTo !== "unassigned") return false
        } else if (task.assignedTo !== selectedAssignee) {
          return false
        }
      }

      // 3. Priority Filter
      if (selectedPriority !== "all" && task.priority !== selectedPriority) {
        return false
      }

      // 4. Label Filter
      if (selectedLabel !== "all" && task.label !== selectedLabel) {
        return false
      }

      // 5. Project Filter
      if (selectedProject !== "all") {
        const taskProject = task.projectId || task.project
        if (selectedProject === "none") {
          if (taskProject && taskProject !== "none") return false
        } else if (taskProject !== selectedProject) {
          return false
        }
      }

      // 6. Due Date Filter
      if (selectedDueDate !== "all") {
        if (!task.dueDate) return false
        const dueDate = new Date(task.dueDate)
        if (isNaN(dueDate.getTime())) return false

        const isTaskOverdue =
          isPast(dueDate) &&
          !isToday(dueDate) &&
          task.status !== "done" &&
          task.status !== "canceled"

        if (selectedDueDate === "overdue" && !isTaskOverdue) return false
        if (selectedDueDate === "today" && !isToday(dueDate)) return false
        if (selectedDueDate === "this-week" && !isThisWeek(dueDate))
          return false
        if (
          selectedDueDate === "later" &&
          (isPast(dueDate) || isThisWeek(dueDate))
        )
          return false
      }

      return true
    })
  }, [
    allTasks,
    searchQuery,
    selectedAssignee,
    selectedPriority,
    selectedLabel,
    selectedProject,
    selectedDueDate,
  ])

  // Sort filtered tasks
  const sortedTasks = React.useMemo(() => {
    const list = [...filteredTasks]
    switch (sortBy) {
      case "priority-desc":
        return list.sort(
          (a, b) =>
            (priorityWeight[b.priority] || 0) -
            (priorityWeight[a.priority] || 0)
        )
      case "priority-asc":
        return list.sort(
          (a, b) =>
            (priorityWeight[a.priority] || 0) -
            (priorityWeight[b.priority] || 0)
        )
      case "dueDate":
        return list.sort((a, b) => {
          if (!a.dueDate) return 1
          if (!b.dueDate) return -1
          return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
        })
      case "title":
        return list.sort((a, b) => a.title.localeCompare(b.title))
      case "manual":
      default:
        return list
    }
  }, [filteredTasks, sortBy, priorityWeight])

  // Active filters check
  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedAssignee !== "all" ||
    selectedPriority !== "all" ||
    selectedLabel !== "all" ||
    selectedProject !== "all" ||
    selectedDueDate !== "all" ||
    sortBy !== "manual"

  const activeFiltersCount = React.useMemo(() => {
    return [
      searchQuery.trim() !== "",
      selectedAssignee !== "all",
      selectedPriority !== "all",
      selectedLabel !== "all",
      selectedProject !== "all",
      selectedDueDate !== "all",
    ].filter(Boolean).length
  }, [
    searchQuery,
    selectedAssignee,
    selectedPriority,
    selectedLabel,
    selectedProject,
    selectedDueDate,
  ])

  const handleClearFilters = React.useCallback(() => {
    setSearchQuery("")
    setSelectedAssignee("all")
    setSelectedPriority("all")
    setSelectedLabel("all")
    setSelectedProject("all")
    setSelectedDueDate("all")
    setSortBy("manual")
  }, [])

  // Visible columns
  const visibleColumns = React.useMemo(
    () => columns.filter((col) => col.visible),
    [columns]
  )

  // Task statuses configuration for bulk dropdowns
  const taskStatuses: {
    value: TaskStatus
    labelKey: string
    icon: React.ComponentType<{ className?: string }>
    color: string
  }[] = [
    {
      value: "backlog",
      labelKey: "status.backlog",
      icon: HelpCircle,
      color: "text-muted-foreground",
    },
    {
      value: "todo",
      labelKey: "status.todo",
      icon: Circle,
      color: "text-sky-500",
    },
    {
      value: "in progress",
      labelKey: "status.inProgress",
      icon: Clock,
      color: "text-amber-500",
    },
    {
      value: "in review",
      labelKey: "status.inReview",
      icon: Eye,
      color: "text-purple-500",
    },
    {
      value: "done",
      labelKey: "status.done",
      icon: CheckCircle2,
      color: "text-emerald-500",
    },
    {
      value: "canceled",
      labelKey: "status.canceled",
      icon: XCircle,
      color: "text-red-500",
    },
  ]

  // Priority options for bulk dropdowns
  const priorityOptions: {
    value: TaskPriority
    labelKey: string
    icon: React.ComponentType<{ className?: string }>
    color: string
  }[] = [
    {
      value: "low",
      labelKey: "priority.low",
      icon: ArrowDown,
      color: "text-slate-500",
    },
    {
      value: "medium",
      labelKey: "priority.medium",
      icon: ArrowRight,
      color: "text-blue-500",
    },
    {
      value: "high",
      labelKey: "priority.high",
      icon: ArrowUp,
      color: "text-orange-500",
    },
    {
      value: "urgent",
      labelKey: "priority.urgent",
      icon: Flame,
      color: "text-rose-500",
    },
  ]

  // Swimlane definitions
  const swimlaneGroups = React.useMemo(() => {
    if (swimlane === "none") return null

    if (swimlane === "priority") {
      const groups: {
        id: string
        title: string
        icon: React.ComponentType<{ className?: string }>
        tasks: Task[]
      }[] = [
        {
          id: "urgent",
          title: t("priority.urgent") || "Urgent",
          icon: Flame,
          tasks: sortedTasks.filter((task) => task.priority === "urgent"),
        },
        {
          id: "high",
          title: t("priority.high"),
          icon: ArrowUp,
          tasks: sortedTasks.filter((task) => task.priority === "high"),
        },
        {
          id: "medium",
          title: t("priority.medium"),
          icon: ArrowRight,
          tasks: sortedTasks.filter((task) => task.priority === "medium"),
        },
        {
          id: "low",
          title: t("priority.low"),
          icon: ArrowDown,
          tasks: sortedTasks.filter((task) => task.priority === "low"),
        },
      ]
      return groups
    }

    if (swimlane === "label") {
      const labelConfigs: {
        id: TaskLabel
        title: string
      }[] = [
        { id: "bug", title: t("labels.bug") },
        { id: "feature", title: t("labels.feature") },
        { id: "documentation", title: t("labels.documentation") },
        { id: "design", title: t("labels.design") },
        { id: "improvement", title: t("labels.improvement") },
      ]
      return labelConfigs
        .map((lc) => ({
          id: lc.id,
          title: lc.title,
          icon: Tag,
          tasks: sortedTasks.filter((task) => task.label === lc.id),
        }))
        .filter((group) => group.tasks.length > 0)
    }

    if (swimlane === "assignee") {
      const assignedUserIds = Array.from(
        new Set(
          sortedTasks.map((t) => t.assignedTo || "unassigned")
        )
      )
      return assignedUserIds.map((userId) => {
        const user = usersDataList.find((u) => u.id === userId)
        const name = user ? `${user.firstName} ${user.lastName}` : "Unassigned"
        return {
          id: userId,
          title: name,
          icon: User,
          tasks: sortedTasks.filter((t) =>
            userId === "unassigned"
              ? !t.assignedTo || t.assignedTo === "unassigned"
              : t.assignedTo === userId
          ),
        }
      })
    }

    if (swimlane === "project") {
      const projectIds = Array.from(
        new Set(
          sortedTasks.map((t) => t.projectId || t.project || "none")
        )
      )
      return projectIds.map((pId) => {
        const proj = projects.find((p) => p.id === pId)
        const name = proj ? proj.title : "No Project"
        return {
          id: pId,
          title: name,
          icon: FolderKanban,
          tasks: sortedTasks.filter((t) => {
            const currentProj = t.projectId || t.project || "none"
            return currentProj === pId
          }),
        }
      })
    }

    return null
  }, [swimlane, sortedTasks, t])

  return (
    <div className="space-y-4 min-w-0 w-full">
      {/* 1. Kanban Controls Toolbar */}
      <div className="flex flex-col gap-3 rounded-xl border bg-card p-3 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* Search Input */}
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground pointer-events-none" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("searchPlaceholder")}
              aria-label={t("searchPlaceholder")}
              className="pl-8 h-8 text-xs bg-background"
            />
            {searchQuery && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSearchQuery("")}
                className="absolute right-1 top-1/2 -translate-y-1/2 size-6 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="size-3" />
              </Button>
            )}
          </div>

          {/* Action buttons on right */}
          <div className="flex items-center gap-2 ml-auto">
            {/* Columns Customization Popover */}
            <Popover>
              <PopoverTrigger
                render={
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 text-xs gap-1.5 cursor-pointer"
                  >
                    <SlidersHorizontal className="size-3.5 text-muted-foreground" />
                    <span>{t("kanban.manageColumns")}</span>
                  </Button>
                }
              />
              <PopoverContent align="end" className="w-80 text-xs p-3">
                <PopoverHeader className="flex items-center justify-between pb-2 border-b">
                  <PopoverTitle className="text-xs font-semibold">
                    {t("kanban.columnSettings")}
                  </PopoverTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 text-[11px] text-muted-foreground gap-1 px-1.5 cursor-pointer"
                    onClick={resetColumnsToDefault}
                  >
                    <RotateCcw className="size-3" />
                    <span>Reset</span>
                  </Button>
                </PopoverHeader>

                <div className="py-2.5 space-y-3">
                  {columns.map((col) => (
                    <div
                      key={col.id}
                      className="flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={cn("size-2 rounded-full", col.dotColor)}
                        />
                        <span className="font-medium truncate">
                          {col.title}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <div className="flex items-center gap-1">
                          <span className="text-[10px] text-muted-foreground">
                            WIP:
                          </span>
                          <Input
                            type="number"
                            min="0"
                            max="99"
                            value={col.wipLimit ?? 0}
                            onChange={(e) => {
                              const val = parseInt(e.target.value, 10)
                              updateColumns((prev) =>
                                prev.map((c) =>
                                  c.id === col.id
                                    ? {
                                        ...c,
                                        wipLimit: isNaN(val) || val <= 0 ? 0 : val,
                                      }
                                    : c
                                )
                              )
                            }}
                            className="h-6 w-12 text-center text-xs p-0 bg-background"
                          />
                        </div>

                        <Switch
                          checked={col.visible}
                          onCheckedChange={(checked) => {
                            updateColumns((prev) =>
                              prev.map((c) =>
                                c.id === col.id ? { ...c, visible: checked } : c
                              )
                            )
                          }}
                          size="sm"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </PopoverContent>
            </Popover>

            {/* Quick Add Button */}
            {canCreate && (
              <Button
                size="sm"
                className="h-8 text-xs gap-1.5 cursor-pointer shadow-xs"
                onClick={() => handleOpenCreate("todo")}
              >
                <Plus className="size-3.5" />
                <span>{t("createTask")}</span>
              </Button>
            )}
          </div>
        </div>

        {/* Filters and Grouping row */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-border/50 text-xs">
          {/* Section Indicator */}
          <div className="flex items-center gap-1.5 text-muted-foreground mr-0.5 shrink-0 font-medium text-[11px]">
            <Filter className="size-3 text-muted-foreground" />
            <span>{t("kanban.filters")}:</span>
            {activeFiltersCount > 0 && (
              <Badge
                variant="secondary"
                className="h-4 min-w-4 px-1 text-[10px] font-semibold leading-none rounded-full flex items-center justify-center bg-primary/10 text-primary"
              >
                {activeFiltersCount}
              </Badge>
            )}
          </div>

          {/* Assignee Filter */}
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[11px] text-muted-foreground flex items-center gap-1">
              <User className="size-3" />
              <span>{t("kanban.filterAssignee")}:</span>
            </span>
            <Select
              value={selectedAssignee}
              onValueChange={(val) => setSelectedAssignee(val || "all")}
            >
              <SelectTrigger
                aria-label={t("kanban.filterAssignee")}
                className="w-[125px] h-7 text-xs bg-background"
              >
                <SelectValue placeholder={t("kanban.filterAssignee")} />
              </SelectTrigger>
              <SelectContent className="text-xs">
                <SelectItem value="all">{t("kanban.all")}</SelectItem>
                <SelectItem value="unassigned">{t("fields.unassigned")}</SelectItem>
                {usersDataList.map((u) => (
                  <SelectItem key={u.id} value={u.id}>
                    {u.firstName} {u.lastName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Priority Filter */}
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[11px] text-muted-foreground flex items-center gap-1">
              <AlertCircle className="size-3" />
              <span>{t("kanban.filterPriority")}:</span>
            </span>
            <Select
              value={selectedPriority}
              onValueChange={(val) => setSelectedPriority(val || "all")}
            >
              <SelectTrigger
                aria-label={t("kanban.filterPriority")}
                className="w-[110px] h-7 text-xs bg-background"
              >
                <SelectValue placeholder={t("kanban.filterPriority")} />
              </SelectTrigger>
              <SelectContent className="text-xs">
                <SelectItem value="all">{t("kanban.all")}</SelectItem>
                <SelectItem value="urgent">
                  {t("priority.urgent") || "Urgent"}
                </SelectItem>
                <SelectItem value="high">{t("priority.high")}</SelectItem>
                <SelectItem value="medium">{t("priority.medium")}</SelectItem>
                <SelectItem value="low">{t("priority.low")}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Label Filter */}
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[11px] text-muted-foreground flex items-center gap-1">
              <Tag className="size-3" />
              <span>{t("kanban.filterLabel")}:</span>
            </span>
            <Select
              value={selectedLabel}
              onValueChange={(val) => setSelectedLabel(val || "all")}
            >
              <SelectTrigger
                aria-label={t("kanban.filterLabel")}
                className="w-[115px] h-7 text-xs bg-background capitalize"
              >
                <SelectValue placeholder={t("kanban.filterLabel")} />
              </SelectTrigger>
              <SelectContent className="text-xs">
                <SelectItem value="all">{t("kanban.all")}</SelectItem>
                <SelectItem value="bug">{t("labels.bug")}</SelectItem>
                <SelectItem value="feature">{t("labels.feature")}</SelectItem>
                <SelectItem value="documentation">
                  {t("labels.documentation")}
                </SelectItem>
                <SelectItem value="design">{t("labels.design")}</SelectItem>
                <SelectItem value="improvement">
                  {t("labels.improvement")}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Project Filter */}
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[11px] text-muted-foreground flex items-center gap-1">
              <FolderKanban className="size-3" />
              <span>{t("kanban.filterProject")}:</span>
            </span>
            <Select
              value={selectedProject}
              onValueChange={(val) => setSelectedProject(val || "all")}
            >
              <SelectTrigger
                aria-label={t("kanban.filterProject")}
                className="w-[130px] h-7 text-xs bg-background"
              >
                <SelectValue placeholder={t("kanban.filterProject")} />
              </SelectTrigger>
              <SelectContent className="text-xs">
                <SelectItem value="all">{t("kanban.all")}</SelectItem>
                <SelectItem value="none">No Project</SelectItem>
                {projects.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    {p.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Due Date Filter */}
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[11px] text-muted-foreground flex items-center gap-1">
              <Calendar className="size-3" />
              <span>{t("kanban.filterDueDate")}:</span>
            </span>
            <Select
              value={selectedDueDate}
              onValueChange={(val) => setSelectedDueDate(val || "all")}
            >
              <SelectTrigger
                aria-label={t("kanban.filterDueDate")}
                className="w-[125px] h-7 text-xs bg-background"
              >
                <SelectValue placeholder={t("kanban.filterDueDate")} />
              </SelectTrigger>
              <SelectContent className="text-xs">
                <SelectItem value="all">{t("kanban.dueAll")}</SelectItem>
                <SelectItem value="overdue">{t("kanban.dueOverdue")}</SelectItem>
                <SelectItem value="today">{t("kanban.dueToday")}</SelectItem>
                <SelectItem value="this-week">
                  {t("kanban.dueThisWeek")}
                </SelectItem>
                <SelectItem value="later">{t("kanban.dueLater")}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Reset Filters button */}
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearFilters}
              aria-label={t("kanban.clearFilters")}
              className="h-7 text-xs text-muted-foreground hover:text-foreground gap-1 px-2 cursor-pointer shrink-0"
            >
              <FilterX className="size-3 text-rose-500" />
              <span>{t("kanban.clearFilters")}</span>
            </Button>
          )}

          {/* Swimlane Selector */}
          <div className="flex items-center gap-1.5 sm:ml-auto shrink-0">
            <span className="text-[11px] text-muted-foreground flex items-center gap-1">
              <Layers className="size-3" />
              <span>{t("kanban.swimlanes")}:</span>
            </span>
            <Select
              value={swimlane}
              onValueChange={(val) => setSwimlane((val as SwimlaneOption) || "none")}
            >
              <SelectTrigger
                aria-label={t("kanban.swimlanes")}
                className="w-[125px] h-7 text-xs bg-background"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="text-xs">
                <SelectItem value="none">{t("kanban.swimlaneNone")}</SelectItem>
                <SelectItem value="priority">
                  {t("kanban.swimlanePriority")}
                </SelectItem>
                <SelectItem value="label">{t("kanban.swimlaneLabel")}</SelectItem>
                <SelectItem value="assignee">
                  {t("kanban.swimlaneAssignee")}
                </SelectItem>
                <SelectItem value="project">
                  {t("kanban.swimlaneProject")}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Sort By Selector */}
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[11px] text-muted-foreground flex items-center gap-1">
              <ArrowDownUp className="size-3" />
              <span>{t("kanban.sortBy")}:</span>
            </span>
            <Select
              value={sortBy}
              onValueChange={(val) => setSortBy((val as SortOption) || "manual")}
            >
              <SelectTrigger
                aria-label={t("kanban.sortBy")}
                className="w-[150px] h-7 text-xs bg-background"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="text-xs">
                <SelectItem value="manual">{t("kanban.sortManual")}</SelectItem>
                <SelectItem value="priority-desc">
                  {t("kanban.sortPriorityDesc")}
                </SelectItem>
                <SelectItem value="priority-asc">
                  {t("kanban.sortPriorityAsc")}
                </SelectItem>
                <SelectItem value="dueDate">
                  {t("kanban.sortDueDate")}
                </SelectItem>
                <SelectItem value="title">{t("kanban.sortTitle")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* 2. Board Columns View */}
      {visibleColumns.length === 0 ? (
        <div className="rounded-xl border border-dashed p-12 text-center text-muted-foreground space-y-3">
          <p className="text-sm font-medium">All columns are hidden</p>
          <p className="text-xs">
            Open &quot;Columns&quot; settings above to enable at least one column.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={resetColumnsToDefault}
            className="cursor-pointer gap-1.5"
          >
            <RotateCcw className="size-3.5" />
            <span>Reset Columns to Default</span>
          </Button>
        </div>
      ) : swimlaneGroups ? (
        /* Swimlanes View */
        <div className="space-y-6">
          {swimlaneGroups.map((group) => {
            const GroupIcon = group.icon
            return (
              <div
                key={group.id}
                className="space-y-2.5 rounded-2xl border bg-card/40 p-3 shadow-2xs"
              >
                {/* Swimlane Header */}
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <GroupIcon className="size-4 text-primary" />
                    <h3 className="text-sm font-semibold text-foreground">
                      {group.title}
                    </h3>
                    <Badge
                      variant="secondary"
                      className="h-5 px-1.5 text-xs font-mono"
                    >
                      {group.tasks.length}
                    </Badge>
                  </div>
                </div>

                {/* Columns for this swimlane */}
                <div className="flex gap-4 overflow-x-auto pb-3 pt-1 items-start scrollbar-thin">
                  {visibleColumns.map((col) => (
                    <KanbanColumn
                      key={`${group.id}-${col.id}`}
                      column={col}
                      tasks={group.tasks.filter((t) => t.status === col.id)}
                      onSelectTask={(task) => setSelectedTask(task)}
                      selectedTaskIds={selectedTaskIds}
                      onToggleSelectTask={handleToggleSelectTask}
                      onDropTask={handleDropTask}
                      onMoveTask={handleDropTask}
                      onDeleteTask={(task) => setDeletingTask(task)}
                      onQuickEditTask={(task) => setQuickEditingTask(task)}
                      onOpenCreateDialog={() => handleOpenCreate(col.id)}
                      onInlineCreateTask={handleInlineCreate}
                      canCreate={canCreate}
                      canUpdate={canUpdate}
                      canDelete={canDelete}
                      availableColumns={visibleColumns}
                      isSelectionActive={selectedTaskIds.length > 0}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        /* Standard Kanban Board (No Swimlane) */
        <div className="flex gap-4 overflow-x-auto pb-6 pt-1 items-start min-h-[500px] scrollbar-thin">
          {visibleColumns.map((col) => (
            <KanbanColumn
              key={col.id}
              column={col}
              tasks={sortedTasks.filter((t) => t.status === col.id)}
              onSelectTask={(task) => setSelectedTask(task)}
              selectedTaskIds={selectedTaskIds}
              onToggleSelectTask={handleToggleSelectTask}
              onDropTask={handleDropTask}
              onMoveTask={handleDropTask}
              onDeleteTask={(task) => setDeletingTask(task)}
              onQuickEditTask={(task) => setQuickEditingTask(task)}
              onOpenCreateDialog={() => handleOpenCreate(col.id)}
              onInlineCreateTask={handleInlineCreate}
              canCreate={canCreate}
              canUpdate={canUpdate}
              canDelete={canDelete}
              availableColumns={visibleColumns}
              isSelectionActive={selectedTaskIds.length > 0}
            />
          ))}
        </div>
      )}

      {/* 3. Multi-Selection Floating Action Bar */}
      {selectedTaskIds.length > 0 && (
        <div
          role="toolbar"
          aria-label="Bulk actions toolbar"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 sm:gap-3 rounded-full border bg-background/95 px-3 py-1.5 sm:py-2 shadow-2xl backdrop-blur-md transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 border-primary/20 max-w-[calc(100vw-2rem)] overflow-x-auto"
        >
          <div className="flex items-center gap-1.5 pr-1 text-xs font-medium">
            <Badge
              variant="secondary"
              className="font-mono text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20"
            >
              {selectedTaskIds.length}
            </Badge>
            <span className="hidden sm:inline text-muted-foreground">
              {t("bulk.selected", { count: selectedTaskIds.length })}
            </span>
          </div>

          <div className="h-4 w-px bg-border shrink-0" />

          {/* Bulk Change Status */}
          {canUpdate && (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-8 gap-1.5 rounded-full text-xs font-medium cursor-pointer shadow-xs"
                  >
                    <CheckCircle2 className="size-3.5 text-primary" />
                    <span>{t("bulk.changeStatus")}</span>
                    <ChevronDown className="size-3.5 opacity-60" />
                  </Button>
                }
              />
              <DropdownMenuContent
                align="center"
                side="top"
                className="text-xs w-44 mb-2"
              >
                <DropdownMenuLabel className="text-[11px] text-muted-foreground uppercase tracking-wider font-semibold">
                  {t("bulk.changeStatus")}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {taskStatuses.map((st) => {
                  const Icon = st.icon
                  return (
                    <DropdownMenuItem
                      key={st.value}
                      onClick={() => {
                        bulkUpdateStatus(selectedTaskIds, st.value)
                        toast.add({
                          title: t("bulk.statusUpdated", {
                            count: selectedTaskIds.length,
                          }),
                          description: `${selectedTaskIds.length} task(s) updated to "${t(st.labelKey)}"`,
                        })
                        setSelectedTaskIds([])
                      }}
                      className="gap-2 cursor-pointer"
                    >
                      <Icon className={cn("size-3.5", st.color)} />
                      <span>{t(st.labelKey)}</span>
                    </DropdownMenuItem>
                  )
                })}
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {/* Bulk Change Priority */}
          {canUpdate && (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-8 gap-1.5 rounded-full text-xs font-medium cursor-pointer shadow-xs"
                  >
                    <Flame className="size-3.5 text-orange-500" />
                    <span>{t("bulk.changePriority")}</span>
                    <ChevronDown className="size-3.5 opacity-60" />
                  </Button>
                }
              />
              <DropdownMenuContent
                align="center"
                side="top"
                className="text-xs w-40 mb-2"
              >
                <DropdownMenuLabel className="text-[11px] text-muted-foreground uppercase tracking-wider font-semibold">
                  {t("bulk.changePriority")}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {priorityOptions.map((po) => {
                  const Icon = po.icon
                  return (
                    <DropdownMenuItem
                      key={po.value}
                      onClick={() => {
                        bulkUpdateTasks(selectedTaskIds, { priority: po.value })
                        toast.add({
                          title: "Priority Updated",
                          description: `${selectedTaskIds.length} task(s) updated to ${t(po.labelKey)}.`,
                        })
                        setSelectedTaskIds([])
                      }}
                      className="gap-2 cursor-pointer"
                    >
                      <Icon className={cn("size-3.5", po.color)} />
                      <span>{t(po.labelKey)}</span>
                    </DropdownMenuItem>
                  )
                })}
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {/* Bulk Delete */}
          {canDelete && (
            <Button
              size="sm"
              variant="outline"
              className="h-8 gap-1.5 rounded-full text-xs font-medium text-destructive hover:text-destructive cursor-pointer shadow-xs"
              onClick={() => setBulkDeleteOpen(true)}
            >
              <Trash2 className="size-3.5" />
              <span>{t("bulk.deleteSelected")}</span>
            </Button>
          )}

          <div className="h-4 w-px bg-border shrink-0" />

          {/* Clear selection */}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setSelectedTaskIds([])}
            className="size-7 rounded-full text-muted-foreground hover:text-foreground cursor-pointer"
            title="Clear selection"
          >
            <X className="size-3.5" />
          </Button>
        </div>
      )}

      {/* 4. Dialogs & Modals */}
      <CreateTaskDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        onCreate={handleCreate}
        defaultStatus={createDefaultStatus}
      />

      <QuickEditTaskDialog
        task={quickEditingTask}
        open={!!quickEditingTask}
        onOpenChange={(open) => !open && setQuickEditingTask(null)}
        onUpdate={handleUpdate}
        onFullEdit={handleFullEdit}
      />

      <ViewTaskSheet
        task={selectedTask}
        open={!!selectedTask}
        onOpenChange={(open) => !open && setSelectedTask(null)}
        onQuickEdit={(task) => setQuickEditingTask(task)}
        onEdit={handleFullEdit}
        onDelete={(task) => setDeletingTask(task)}
      />

      <DeleteTaskDialog
        task={deletingTask}
        open={!!deletingTask}
        onOpenChange={(open) => !open && setDeletingTask(null)}
        onConfirm={handleDelete}
      />

      {/* Bulk Delete Confirmation Dialog */}
      <AppDialog
        open={bulkDeleteOpen}
        onOpenChange={setBulkDeleteOpen}
        title={t("bulk.deleteSelected")}
        description={t("bulk.confirmDelete", { count: selectedTaskIds.length })}
        size="sm"
        footer={
          <div className="flex items-center justify-end gap-2 w-full">
            <Button
              type="button"
              variant="outline"
              onClick={() => setBulkDeleteOpen(false)}
            >
              {tCommon("cancel")}
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={() => {
                bulkDeleteTasks(selectedTaskIds)
                toast.add({
                  title: "Tasks Deleted",
                  description: `${selectedTaskIds.length} tasks deleted successfully.`,
                })
                setSelectedTaskIds([])
                setBulkDeleteOpen(false)
              }}
            >
              {tCommon("delete")}
            </Button>
          </div>
        }
      />
    </div>
  )
}
