import * as React from "react"
import type { Metadata } from "next"
import { TasksFeature } from "@/features/tasks"

export const metadata: Metadata = {
  title: "Tasks",
  description: "Task management and issue tracking board",
}

export default function TasksPage() {
  return (
    <React.Suspense
      fallback={
        <div className="space-y-4 animate-pulse">
          <div className="h-8 w-48 bg-muted rounded" />
          <div className="h-4 w-72 bg-muted rounded" />
          <div className="h-96 rounded-xl bg-muted/40 mt-4" />
        </div>
      }
    >
      <TasksFeature />
    </React.Suspense>
  )
}
