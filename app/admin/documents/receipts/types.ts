import type { Doc } from "@/convex/_generated/dataModel"

export type Receipt = Doc<"receipts"> & {
  clientName?: string
  clientEmail?: string | null
  clientPhone?: string | null
  clientAddress?: string | null
}

export const methodLabels: Record<string, string> = {
  bank_transfer: "Bank transfer",
  cash: "Cash",
  cheque: "Cheque",
  card: "Card",
  mobile_money: "Mobile money",
  online: "Online",
  other: "Other",
}
