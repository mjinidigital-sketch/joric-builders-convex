import type { Doc } from "@/convex/_generated/dataModel"

export type Boq = Doc<"billOfQuantities"> & {
  clientName?: string
  clientEmail?: string | null
  clientPhone?: string | null
  clientAddress?: string | null
}
export type BoqSection = Boq["sections"][number]
export type BoqItem = BoqSection["items"][number]

export const statusOptions = [
  { value: "draft", label: "Draft" },
  { value: "in_review", label: "In review" },
  { value: "approved", label: "Approved" },
  { value: "sent", label: "Sent" },
  { value: "accepted", label: "Accepted" },
  { value: "superseded", label: "Superseded" },
  { value: "archived", label: "Archived" },
]
