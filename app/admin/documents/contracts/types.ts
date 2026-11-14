import type { Doc } from "@/convex/_generated/dataModel"

export type Contract = Doc<"contracts"> & {
  clientName?: string
  clientEmail?: string | null
  clientPhone?: string | null
  clientAddress?: string | null
}

export const statusOptions = [
  { value: "draft", label: "Draft" },
  { value: "sent", label: "Sent" },
  { value: "under_review", label: "Under review" },
  { value: "signed", label: "Signed" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
  { value: "terminated", label: "Terminated" },
  { value: "expired", label: "Expired" },
]

export const typeLabels: Record<string, string> = {
  construction: "Construction",
  consultancy: "Consultancy",
  supply: "Supply",
  maintenance: "Maintenance",
  nda: "NDA",
  subcontractor: "Subcontractor",
  other: "Other",
}

export const typeOptions = Object.entries(typeLabels).map(([value, label]) => ({
  value,
  label,
}))
