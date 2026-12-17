import type { Metadata } from "next"
import { ReviewsFeature } from "@/features/reviews"

export const metadata: Metadata = {
  title: "Reviews",
  description: "Moderate ratings and customer feedback",
}

export default function ReviewsPage() {
  return <ReviewsFeature />
}
