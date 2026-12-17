import type { Metadata } from "next"
import { ReportsFeature } from "@/features/reports"

export const metadata: Metadata = {
  title: "Reports & Analytics",
  description: "Revenue analytics, trends, and performance breakdowns",
}

export default function ReportsPage() {
  return <ReportsFeature />
}
