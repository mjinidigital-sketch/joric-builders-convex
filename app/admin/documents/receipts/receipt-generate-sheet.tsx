"use client"

import { LoaderCircle } from "lucide-react"

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { fmtDate, fmtMoney } from "../_shared"
import type { Doc, Id } from "@/convex/_generated/dataModel"

type Payment = Doc<"payments"> & {
  clientName?: string
  invoiceNumber?: string | null
}

export function ReceiptGenerateSheet({
  open,
  onOpenChange,
  receiptable,
  generating,
  onGenerate,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  receiptable: Payment[]
  generating: string | null
  onGenerate: (paymentId: Id<"payments">) => void
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 p-0 sm:max-w-md"
      >
        <SheetHeader className="border-b px-6 py-5">
          <SheetTitle className="text-lg font-semibold">
            Generate receipt
          </SheetTitle>
          <SheetDescription>
            Pick a confirmed payment to issue a receipt for.
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {receiptable.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No confirmed payments without receipts.
            </p>
          ) : (
            <div className="space-y-2">
              {receiptable.map((p) => (
                <button
                  key={p._id}
                  onClick={() => onGenerate(p._id as Id<"payments">)}
                  disabled={generating !== null}
                  className="flex w-full items-center justify-between rounded-md border p-3 text-left transition-colors hover:bg-muted/50 disabled:opacity-50"
                >
                  <div>
                    <p className="text-sm font-medium">
                      {p.clientName ?? "Unknown client"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {fmtDate(p.paymentDate)} ·{" "}
                      {p.invoiceNumber ?? "No invoice"}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">
                      {fmtMoney(p.amount, p.currency)}
                    </p>
                    {generating === p._id && (
                      <LoaderCircle className="ml-auto mt-1 size-4 animate-spin" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
