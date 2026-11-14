import type { Doc } from "@/convex/_generated/dataModel"

export type FloorPlan = Doc<"floorPlans"> & {
  clientName?: string
  clientEmail?: string | null
  clientPhone?: string | null
  clientAddress?: string | null
}

export const statusOptions = [
  { value: "draft", label: "Draft" },
  { value: "in_review", label: "In review" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
  { value: "superseded", label: "Superseded" },
  { value: "archived", label: "Archived" },
]
