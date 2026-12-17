"use client"

import * as React from "react"
import { useSearchParams } from "next/navigation"
import { useTranslations } from "next-intl"
import { Kanban, List } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useRouter, usePathname } from "@/i18n/routing"
import { tasksData } from "./data/tasks"
import { TasksTable } from "./components/tasks-table"
import { KanbanBoard } from "./components/kanban"

export { TaskEditFeature } from "./task-edit-feature"

export function TasksFeature() {
  const t = useTranslations("tasks")
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const viewParam = searchParams.get("view")
  const [internalViewMode, setInternalViewMode] = React.useState<"table" | "kanban">("table")
  const viewMode =
    viewParam === "kanban" || viewParam === "table" ? viewParam : internalViewMode

  const handleViewChange = React.useCallback(
    (mode: "table" | "kanban") => {
      setInternalViewMode(mode)
      const params = new URLSearchParams(searchParams.toString())
      if (mode === "table") {
        params.delete("view")
      } else {
        params.set("view", mode)
      }
      const queryString = params.toString()
      const newPath = queryString ? `${pathname}?${queryString}` : pathname
      router.replace(newPath, { scroll: false })
    },
    [pathname, router, searchParams]
  )

  return (
    <div className="space-y-4 min-w-0 w-full">
      {/* Page Header with View Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            {t("title")}
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            {t("description")}
          </p>
        </div>

        {/* View Switcher Toggle: Table vs Kanban */}
        <div className="flex items-center self-start sm:self-auto border rounded-lg bg-muted/40 p-0.5">
          <Button
            variant="ghost"
            size="sm"
            aria-label={t("kanban.viewTable")}
            aria-pressed={viewMode === "table"}
            className={cn(
              "h-7 px-2.5 text-xs font-medium gap-1.5 rounded-md cursor-pointer transition-all",
              viewMode === "table"
                ? "bg-background text-foreground shadow-xs dark:bg-card"
                : "text-muted-foreground hover:text-foreground hover:bg-transparent"
            )}
            onClick={() => handleViewChange("table")}
          >
            <List className="size-3.5" />
            <span>{t("kanban.viewTable")}</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            aria-label={t("kanban.viewKanban")}
            aria-pressed={viewMode === "kanban"}
            className={cn(
              "h-7 px-2.5 text-xs font-medium gap-1.5 rounded-md cursor-pointer transition-all",
              viewMode === "kanban"
                ? "bg-background text-foreground shadow-xs dark:bg-card"
                : "text-muted-foreground hover:text-foreground hover:bg-transparent"
            )}
            onClick={() => handleViewChange("kanban")}
          >
            <Kanban className="size-3.5" />
            <span>{t("kanban.viewKanban")}</span>
          </Button>
        </div>
      </div>

      {/* Main Content: Table or Kanban Board */}
      {viewMode === "table" ? (
        <TasksTable initialData={tasksData} />
      ) : (
        <KanbanBoard initialData={tasksData} />
      )}
    </div>
  )
}
