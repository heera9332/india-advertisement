"use client"

import * as React from "react"
import { AlertCircle, Plus, Sparkles, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  type Task,
  type TaskStatus,
  type KanbanColumnConfig,
} from "../../data/tasks"
import { KanbanCard } from "./kanban-card"

interface KanbanColumnProps {
  column: KanbanColumnConfig
  tasks: Task[]
  onSelectTask: (task: Task) => void
  selectedTaskIds: string[]
  onToggleSelectTask: (taskId: string) => void
  onDropTask: (taskId: string, targetStatus: TaskStatus) => void
  onMoveTask: (taskId: string, targetStatus: TaskStatus) => void
  onDeleteTask: (task: Task) => void
  onQuickEditTask: (task: Task) => void
  onOpenCreateDialog: (status: TaskStatus) => void
  onInlineCreateTask: (title: string, status: TaskStatus) => void
  canCreate?: boolean
  canUpdate?: boolean
  canDelete?: boolean
  availableColumns: KanbanColumnConfig[]
  isSelectionActive?: boolean
}

export function KanbanColumn({
  column,
  tasks,
  onSelectTask,
  selectedTaskIds,
  onToggleSelectTask,
  onDropTask,
  onMoveTask,
  onDeleteTask,
  onQuickEditTask,
  onOpenCreateDialog,
  onInlineCreateTask,
  canCreate = true,
  canUpdate = true,
  canDelete = true,
  availableColumns,
  isSelectionActive = false,
}: KanbanColumnProps) {
  const [isDragOver, setIsDragOver] = React.useState(false)
  const [isInlineAdding, setIsInlineAdding] = React.useState(false)
  const [inlineTitle, setInlineTitle] = React.useState("")
  const inputRef = React.useRef<HTMLInputElement>(null)

  const count = tasks.length
  const hasWipLimit = typeof column.wipLimit === "number" && column.wipLimit > 0
  const isOverWipLimit = hasWipLimit && count > (column.wipLimit || 0)

  React.useEffect(() => {
    if (isInlineAdding) {
      inputRef.current?.focus()
    }
  }, [isInlineAdding])

  const handleInlineSubmit = (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!inlineTitle.trim()) return
    onInlineCreateTask(inlineTitle.trim(), column.id)
    setInlineTitle("")
    setIsInlineAdding(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleInlineSubmit()
    } else if (e.key === "Escape") {
      setIsInlineAdding(false)
      setInlineTitle("")
    }
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    if (!canUpdate) return
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
    if (!isDragOver) setIsDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    // Only clear if actually leaving this column container
    if (e.currentTarget.contains(e.relatedTarget as Node)) return
    setIsDragOver(false)
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    if (!canUpdate) return
    e.preventDefault()
    setIsDragOver(false)
    const taskId = e.dataTransfer.getData("text/plain")
    if (taskId) {
      onDropTask(taskId, column.id)
    }
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        "flex flex-col w-[300px] shrink-0 rounded-2xl border bg-muted/40 p-3 transition-colors duration-150",
        isDragOver && "ring-2 ring-primary border-primary/60 bg-primary/5",
        isOverWipLimit && "border-amber-500/50 dark:border-amber-500/40"
      )}
    >
      {/* Column Header */}
      <div className="flex items-center justify-between gap-2 pb-2.5 px-1">
        <div className="flex items-center gap-2 min-w-0">
          <span className={cn("size-2.5 rounded-full shrink-0", column.dotColor)} />
          <h2 className="text-sm font-semibold tracking-tight truncate text-foreground">
            {column.title}
          </h2>

          {/* Count Badge / WIP Limit indicator */}
          <Tooltip>
            <TooltipTrigger
              render={
                <Badge
                  variant="secondary"
                  className={cn(
                    "h-5 px-1.5 text-xs font-semibold rounded-md tabular-nums",
                    isOverWipLimit
                      ? "bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/30"
                      : "bg-background/80 text-muted-foreground border border-border/50"
                  )}
                >
                  {hasWipLimit ? `${count}/${column.wipLimit}` : count}
                  {isOverWipLimit && (
                    <AlertCircle className="size-3 text-rose-500 ml-1 shrink-0" />
                  )}
                </Badge>
              }
            />
            {hasWipLimit && (
              <TooltipContent side="top" className="text-xs">
                {isOverWipLimit
                  ? `WIP limit exceeded! Max recommended: ${column.wipLimit}`
                  : `WIP limit: ${column.wipLimit} tasks`}
              </TooltipContent>
            )}
          </Tooltip>
        </div>

        {/* Quick add in header */}
        {canCreate && (
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="size-7 text-muted-foreground hover:text-foreground cursor-pointer rounded-lg"
              onClick={() => setIsInlineAdding((prev) => !prev)}
              title={`Quick add task to ${column.title}`}
            >
              <Plus className="size-4" />
              <span className="sr-only">Add task to {column.title}</span>
            </Button>
          </div>
        )}
      </div>

      {/* Inline Quick Add Task Form */}
      {isInlineAdding && (
        <form
          onSubmit={handleInlineSubmit}
          className="mb-2.5 rounded-xl border bg-card p-2.5 shadow-sm space-y-2 animate-in fade-in-50 duration-150"
        >
          <Input
            ref={inputRef}
            value={inlineTitle}
            onChange={(e) => setInlineTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="What needs to be done? Press Enter..."
            className="h-8 text-xs bg-background"
          />
          <div className="flex items-center justify-between gap-1 pt-1">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-7 text-xs text-muted-foreground gap-1 px-2 cursor-pointer"
              onClick={() => {
                setIsInlineAdding(false)
                onOpenCreateDialog(column.id)
              }}
            >
              <Sparkles className="size-3 text-primary" />
              <span>More fields</span>
            </Button>

            <div className="flex items-center gap-1">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-7 cursor-pointer text-muted-foreground"
                onClick={() => {
                  setIsInlineAdding(false)
                  setInlineTitle("")
                }}
              >
                <X className="size-3.5" />
              </Button>
              <Button
                type="submit"
                size="sm"
                className="h-7 text-xs px-2.5 cursor-pointer"
                disabled={!inlineTitle.trim()}
              >
                Add
              </Button>
            </div>
          </div>
        </form>
      )}

      {/* Task Cards List */}
      <div className="flex-1 space-y-2.5 overflow-y-auto pr-0.5 min-h-[140px] py-1">
        {tasks.map((task) => (
          <KanbanCard
            key={task.id}
            task={task}
            onClick={onSelectTask}
            isSelected={selectedTaskIds.includes(task.id)}
            onToggleSelect={onToggleSelectTask}
            onMoveTask={onMoveTask}
            onDeleteTask={onDeleteTask}
            onQuickEditTask={onQuickEditTask}
            canUpdate={canUpdate}
            canDelete={canDelete}
            availableColumns={availableColumns}
            isSelectionActive={isSelectionActive}
          />
        ))}

        {/* Empty State */}
        {tasks.length === 0 && !isInlineAdding && (
          <div
            className={cn(
              "flex flex-col items-center justify-center p-6 rounded-xl border border-dashed border-border/70 text-center text-muted-foreground/80 min-h-[130px] transition-colors",
              isDragOver ? "border-primary bg-primary/10 text-primary" : "bg-card/30"
            )}
          >
            <p className="text-xs font-medium">No tasks</p>
            <p className="text-[11px] text-muted-foreground/60 mt-0.5">
              Drop tasks here
            </p>
            {canCreate && (
              <Button
                variant="ghost"
                size="sm"
                className="mt-2.5 h-7 text-xs gap-1 text-primary cursor-pointer hover:bg-primary/10"
                onClick={() => setIsInlineAdding(true)}
              >
                <Plus className="size-3.5" />
                <span>Add task</span>
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Bottom "+ Add task" button if not inline adding */}
      {canCreate && !isInlineAdding && tasks.length > 0 && (
        <Button
          variant="ghost"
          size="sm"
          className="mt-2 w-full justify-start text-xs text-muted-foreground hover:text-foreground cursor-pointer h-8 rounded-lg"
          onClick={() => setIsInlineAdding(true)}
        >
          <Plus className="size-3.5 mr-1.5" />
          <span>Add task</span>
        </Button>
      )}
    </div>
  )
}
