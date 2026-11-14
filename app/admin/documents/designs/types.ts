import type { Doc } from "@/convex/_generated/dataModel"

export type Design = Doc<"architecturalDesigns"> & {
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

export const typeLabels: Record<string, string> = {
  concept: "Concept",
  schematic: "Schematic",
  design_development: "Design development",
  construction_documents: "Construction documents",
  as_built: "As built",
  interior: "Interior",
  landscape: "Landscape",
  other: "Other",
}

export const typeOptions = Object.entries(typeLabels).map(([value, label]) => ({
  value,
  label,
}))
