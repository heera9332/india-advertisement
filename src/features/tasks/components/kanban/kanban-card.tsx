"use client"

import * as React from "react"
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Calendar,
  CheckSquare,
  Clock,
  Eye,
  Flame,
  FolderKanban,
  MessageSquare,
  MoreHorizontal,
  Paperclip,
  Pencil,
  Trash2,
} from "lucide-react"
import { format, isPast, isToday } from "date-fns"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  type Task,
  type TaskStatus,
  type KanbanColumnConfig,
  getTaskUser,
  getTaskProject,
} from "../../data/tasks"

interface KanbanCardProps {
  task: Task
  onClick: (task: Task) => void
  isSelected?: boolean
  onToggleSelect?: (taskId: string) => void
  onMoveTask?: (taskId: string, targetStatus: TaskStatus) => void
  onDeleteTask?: (task: Task) => void
  onQuickEditTask?: (task: Task) => void
  canUpdate?: boolean
  canDelete?: boolean
  availableColumns?: KanbanColumnConfig[]
  isSelectionActive?: boolean
}

export function KanbanCard({
  task,
  onClick,
  isSelected = false,
  onToggleSelect,
  onMoveTask,
  onDeleteTask,
  onQuickEditTask,
  canUpdate = true,
  canDelete = true,
  availableColumns = [],
  isSelectionActive = false,
}: KanbanCardProps) {
  const [isDragging, setIsDragging] = React.useState(false)

  const assignedUser = getTaskUser(task.assignedTo)
  const project = getTaskProject(task.projectId || task.project)

  // Due Date calculation
  const dueDateObj = task.dueDate ? new Date(task.dueDate) : null
  const isValidDate = dueDateObj && !isNaN(dueDateObj.getTime())
  const isOverdue =
    isValidDate &&
    isPast(dueDateObj) &&
    !isToday(dueDateObj) &&
    task.status !== "done" &&
    task.status !== "canceled"
  const isDueToday = isValidDate && isToday(dueDateObj)

  // Subtask progress
  const subtasksTotal = task.subtasks?.length || 0
  const subtasksCompleted =
    task.subtasks?.filter((st) => st.completed).length || 0
  const subtaskPercent =
    subtasksTotal > 0
      ? Math.round((subtasksCompleted / subtasksTotal) * 100)
      : 0

  // Priority metadata
  const priorityConfig = React.useMemo(() => {
    switch (task.priority) {
      case "urgent":
        return {
          label: "Urgent",
          icon: Flame,
          className:
            "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
        }
      case "high":
        return {
          label: "High",
          icon: ArrowUp,
          className:
            "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
        }
      case "medium":
        return {
          label: "Medium",
          icon: ArrowRight,
          className:
            "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
        }
      case "low":
      default:
        return {
          label: "Low",
          icon: ArrowDown,
          className:
            "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20",
        }
    }
  }, [task.priority])

  const PriorityIcon = priorityConfig.icon

  // Drag and drop handlers
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    if (!canUpdate) return
    e.dataTransfer.setData("text/plain", task.id)
    e.dataTransfer.effectAllowed = "move"
    setIsDragging(true)
  }

  const handleDragEnd = () => {
    setIsDragging(false)
  }

  const userInitials = assignedUser
    ? `${assignedUser.firstName[0] || ""}${assignedUser.lastName[0] || ""}`.toUpperCase()
    : "U"

  return (
    <div
      role="button"
      tabIndex={0}
      draggable={canUpdate}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={() => onClick(task)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onClick(task)
        }
      }}
      className={cn(
        "group relative flex flex-col gap-2.5 rounded-xl border bg-card p-3.5 text-card-foreground shadow-xs transition-all duration-150 cursor-pointer select-none",
        "hover:border-primary/40 hover:shadow-md hover:-translate-y-0.5",
        isDragging && "opacity-40 scale-[0.98] border-dashed border-primary shadow-none",
        isSelected && "border-primary bg-primary/5 ring-1 ring-primary/30"
      )}
    >
      {/* Header: ID, Checkbox, Priority & Quick Actions */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {/* Checkbox (visible on hover, or when selected, or in bulk selection mode) */}
          <div
            className={cn(
              "transition-opacity duration-150",
              isSelectionActive || isSelected
                ? "opacity-100"
                : "opacity-0 group-hover:opacity-100"
            )}
            onClick={(e) => e.stopPropagation()}
          >
            <Checkbox
              checked={isSelected}
              onCheckedChange={() => onToggleSelect?.(task.id)}
              aria-label={`Select task ${task.id}`}
              className="size-4"
            />
          </div>

          <span className="font-mono text-[11px] font-semibold text-muted-foreground/80 tracking-tight">
            {task.id}
          </span>
        </div>

        <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
          {/* Priority Badge */}
          <Badge
            variant="outline"
            className={cn(
              "h-5 px-1.5 py-0 text-[10px] font-medium gap-1 uppercase tracking-wider rounded-md border",
              priorityConfig.className
            )}
          >
            <PriorityIcon className="size-3" />
            <span>{priorityConfig.label}</span>
          </Badge>

          {/* Quick Action Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-6 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <MoreHorizontal className="size-3.5" />
                  <span className="sr-only">Task actions</span>
                </Button>
              }
            />
            <DropdownMenuContent align="end" className="w-44 text-xs">
              <DropdownMenuLabel className="text-[11px] font-semibold text-muted-foreground">
                {task.id}
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => onClick(task)}
                className="gap-2 cursor-pointer"
              >
                <Eye className="size-3.5 text-muted-foreground" />
                <span>View Details</span>
              </DropdownMenuItem>
              {canUpdate && onQuickEditTask && (
                <DropdownMenuItem
                  onClick={() => onQuickEditTask(task)}
                  className="gap-2 cursor-pointer"
                >
                  <Pencil className="size-3.5 text-muted-foreground" />
                  <span>Quick Edit</span>
                </DropdownMenuItem>
              )}

              {/* Move to Column Submenu */}
              {canUpdate && onMoveTask && availableColumns.length > 0 && (
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger className="gap-2 cursor-pointer">
                    <Clock className="size-3.5 text-muted-foreground" />
                    <span>Move to...</span>
                  </DropdownMenuSubTrigger>
                  <DropdownMenuSubContent className="text-xs">
                    {availableColumns
                      .filter((col) => col.id !== task.status)
                      .map((col) => (
                        <DropdownMenuItem
                          key={col.id}
                          onClick={() => onMoveTask(task.id, col.id)}
                          className="gap-2 cursor-pointer"
                        >
                          <span
                            className={cn("size-2 rounded-full", col.dotColor)}
                          />
                          <span>{col.title}</span>
                        </DropdownMenuItem>
                      ))}
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
              )}

              {canDelete && onDeleteTask && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => onDeleteTask(task)}
                    className="gap-2 text-destructive focus:text-destructive cursor-pointer"
                  >
                    <Trash2 className="size-3.5" />
                    <span>Delete</span>
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Task Title */}
      <h3 className="text-sm font-medium leading-snug line-clamp-2 text-foreground group-hover:text-primary transition-colors">
        {task.title}
      </h3>

      {/* Project & Tags */}
      {(project || (task.tags && task.tags.length > 0) || task.label) && (
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          {project && (
            <Badge
              variant="secondary"
              className="h-5 px-1.5 text-[10px] font-normal gap-1 bg-muted/70 text-muted-foreground hover:bg-muted"
            >
              <FolderKanban className="size-2.5 text-primary" />
              <span className="truncate max-w-[120px]">{project.title}</span>
            </Badge>
          )}

          {task.label && (
            <Badge
              variant="outline"
              className="h-5 px-1.5 text-[10px] font-normal capitalize border-muted-foreground/20 text-muted-foreground"
            >
              {task.label}
            </Badge>
          )}

          {task.tags?.slice(0, 2).map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              className="h-5 px-1.5 text-[10px] font-normal bg-primary/5 text-primary border-primary/20"
            >
              {tag}
            </Badge>
          ))}

          {task.tags && task.tags.length > 2 && (
            <span className="text-[10px] text-muted-foreground font-medium">
              +{task.tags.length - 2}
            </span>
          )}
        </div>
      )}

      {/* Subtask Progress Bar (if subtasks exist) */}
      {subtasksTotal > 0 && (
        <div className="space-y-1 pt-1">
          <div className="flex items-center justify-between text-[11px] text-muted-foreground">
            <span className="flex items-center gap-1">
              <CheckSquare className="size-3 text-muted-foreground/70" />
              <span>Subtasks</span>
            </span>
            <span className="font-mono text-[10px] font-medium">
              {subtasksCompleted}/{subtasksTotal}
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
            <div
              className={cn(
                "h-full rounded-full transition-all duration-300",
                subtasksCompleted === subtasksTotal
                  ? "bg-emerald-500"
                  : "bg-primary"
              )}
              style={{ width: `${subtaskPercent}%` }}
            />
          </div>
        </div>
      )}

      {/* Footer: Due Date, Comments, Attachments & Assignee */}
      <div className="flex items-center justify-between gap-2 pt-2 border-t border-border/50 text-[11px] text-muted-foreground">
        <div className="flex items-center gap-2.5">
          {/* Due date indicator */}
          {isValidDate && (
            <Tooltip>
              <TooltipTrigger
                render={
                  <div
                    className={cn(
                      "flex items-center gap-1 font-medium",
                      isOverdue && "text-rose-600 dark:text-rose-400 font-semibold",
                      isDueToday && "text-amber-600 dark:text-amber-400 font-semibold",
                      !isOverdue && !isDueToday && "text-muted-foreground"
                    )}
                  >
                    <Calendar className="size-3" />
                    <span>{format(dueDateObj, "MMM d")}</span>
                  </div>
                }
              />
              <TooltipContent side="bottom" className="text-xs">
                {isOverdue
                  ? `Overdue (${format(dueDateObj, "PPP")})`
                  : isDueToday
                  ? `Due Today (${format(dueDateObj, "PPP")})`
                  : `Due on ${format(dueDateObj, "PPP")}`}
              </TooltipContent>
            </Tooltip>
          )}

          {/* Comment count */}
          {(task.commentsCount || (task.comments && task.comments.length > 0)) ? (
            <div className="flex items-center gap-1 hover:text-foreground transition-colors">
              <MessageSquare className="size-3" />
              <span className="text-[10px] font-medium">
                {task.commentsCount || task.comments?.length || 0}
              </span>
            </div>
          ) : null}

          {/* Attachment count */}
          {task.attachmentsCount && task.attachmentsCount > 0 ? (
            <div className="flex items-center gap-1 hover:text-foreground transition-colors">
              <Paperclip className="size-3" />
              <span className="text-[10px] font-medium">
                {task.attachmentsCount}
              </span>
            </div>
          ) : null}
        </div>

        {/* Assignee Avatar */}
        <div>
          {assignedUser ? (
            <Tooltip>
              <TooltipTrigger
                render={
                  <Avatar className="size-6 border border-background shadow-2xs">
                    {assignedUser.avatar && (
                      <AvatarImage
                        src={assignedUser.avatar}
                        alt={`${assignedUser.firstName} ${assignedUser.lastName}`}
                      />
                    )}
                    <AvatarFallback className="text-[10px] font-semibold bg-primary/10 text-primary">
                      {userInitials}
                    </AvatarFallback>
                  </Avatar>
                }
              />
              <TooltipContent side="bottom" className="text-xs">
                {assignedUser.firstName} {assignedUser.lastName} ({assignedUser.role})
              </TooltipContent>
            </Tooltip>
          ) : (
            <Tooltip>
              <TooltipTrigger
                render={
                  <div className="size-6 rounded-full border border-dashed border-muted-foreground/40 flex items-center justify-center text-[10px] text-muted-foreground/60 hover:border-primary hover:text-primary transition-colors">
                    +
                  </div>
                }
              />
              <TooltipContent side="bottom" className="text-xs">
                Unassigned
              </TooltipContent>
            </Tooltip>
          )}
        </div>
      </div>
    </div>
  )
}
