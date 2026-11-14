"use client"

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import type { Doc } from "@/convex/_generated/dataModel"

import { FinancialDocForm, type LineItem } from "../_financial-form"
import { statusOptions, type Invoice } from "./types"

export function InvoiceFormSheet({
  open,
  onOpenChange,
  editing,
  clients,
  submitting,
  onSubmit,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  editing: Invoice | null
  clients: Doc<"clients">[] | undefined
  submitting: boolean
  onSubmit: (data: Record<string, unknown>) => void
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 overflow-y-auto p-0 data-[side=right]:w-1/2 data-[side=right]:sm:max-w-none"
      >
        <SheetHeader className="border-b px-6 py-5">
          <SheetTitle className="text-lg font-semibold">
            {editing ? `Edit ${editing.invoiceNumber}` : "New invoice"}
          </SheetTitle>
          <SheetDescription>
            {editing
              ? "Update invoice details and line items."
              : "Invoice number is generated automatically."}
          </SheetDescription>
        </SheetHeader>
        <FinancialDocForm
          key={editing?._id ?? "new"}
          clients={clients}
          statusOptions={statusOptions}
          dateLabel="Invoice date"
          primaryDateField="invoiceDate"
          secondDateLabel="Due date"
          secondDateField="dueDate"
          initial={
            editing
              ? {
                  clientId: editing.clientId,
                  subject: editing.subject,
                  status: editing.status,
                  dateValue: editing.invoiceDate,
                  secondDateValue: editing.dueDate,
                  currency: editing.currency,
                  introText: editing.introText,
                  notes: editing.notes,
                  terms: editing.paymentTerms ?? editing.termsAndConditions,
                  lineItems: editing.lineItems as LineItem[],
                }
              : undefined
          }
          onSubmit={onSubmit}
          submitting={submitting}
          submitLabel={editing ? "Save changes" : "Create invoice"}
        />
      </SheetContent>
    </Sheet>
  )
}
