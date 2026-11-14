"use client"

import { useState } from "react"
import { useMutation, useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { toast } from "sonner"
import { FileText, LoaderCircle, Zap } from "lucide-react"

import { DataTable } from "../../users/data-table"
import { Button } from "@/components/ui/button"
import { DocPreviewSheet } from "../_shared"
import { columns, facets } from "./columns"
import { ReceiptGenerateSheet } from "./receipt-generate-sheet"
import { ReceiptPreview, receiptPdfChrome } from "./receipt-preview"
import type { Receipt } from "./types"

export default function ReceiptsPage() {
  const receipts = useQuery(api.documents.listReceipts)
  const payments = useQuery(api.payments.list)
  const siteSettings = useQuery(api.siteSettings.get, {})
  const generateReceipt = useMutation(api.documents.generateReceipt)
  const removeReceipt = useMutation(api.documents.removeReceipt)

  const [viewing, setViewing] = useState<Receipt | null>(null)
  const [genOpen, setGenOpen] = useState(false)
  const [generating, setGenerating] = useState<string | null>(null)

  const receiptable = (payments ?? []).filter(
    (p) => p.status === "confirmed" && !p.receiptId
  )

  const handleGenerate = async (paymentId: Id<"payments">) => {
    setGenerating(paymentId)
    try {
      await generateReceipt({ paymentId })
      toast.success("Receipt generated")
      setGenOpen(false)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Generation failed")
    } finally {
      setGenerating(null)
    }
  }

  return (
    <div className="w-full mx-auto p-4 md:p-8">
      <div className="mb-2 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Receipts</h1>
          <p className="text-sm text-muted-foreground">
            Receipts generated from confirmed payments.
          </p>
        </div>
        <Button onClick={() => setGenOpen(true)} className="shrink-0" variant="accent">
          <Zap className="mr-2 size-4" />
          Generate receipt
        </Button>
      </div>

      {receipts === undefined ? (
        <div className="flex h-64 items-center justify-center">
          <LoaderCircle className="size-6 animate-spin text-muted-foreground" />
        </div>
      ) : receipts.length === 0 ? (
        <div className="flex h-64 flex-col items-center justify-center gap-3 rounded-md border border-dashed">
          <FileText className="size-8 text-muted-foreground" />
          <div className="text-center">
            <p className="font-medium">No receipts yet</p>
            <p className="text-sm text-muted-foreground">
              Confirm a payment, then generate its receipt.
            </p>
          </div>
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={receipts as Receipt[]}
          searchPlaceholder="Search receipts..."
          facets={facets}
          meta={{
            onView: setViewing,
            onDelete: async (r: Receipt) => {
              if (!window.confirm(`Delete receipt ${r.receiptNumber}?`)) return
              try {
                await removeReceipt({ id: r._id as Id<"receipts"> })
                toast.success("Receipt deleted")
              } catch (err) {
                toast.error(
                  err instanceof Error ? err.message : "Delete failed"
                )
              }
            },
          }}
        />
      )}

      <ReceiptGenerateSheet
        open={genOpen}
        onOpenChange={setGenOpen}
        receiptable={receiptable}
        generating={generating}
        onGenerate={handleGenerate}
      />

      <DocPreviewSheet
        open={viewing !== null}
        onOpenChange={(open) => !open && setViewing(null)}
        title="Receipt"
        docNumber={viewing?.receiptNumber}
        contentClassName="max-w-[210mm] border-0 bg-transparent p-0 shadow-none"
        pdfFileName={
          viewing ? `receipt-${viewing.receiptNumber}` : undefined
        }
        pdfChrome={
          viewing ? receiptPdfChrome(viewing, siteSettings) : undefined
        }
      >
        {viewing && (
          <ReceiptPreview receipt={viewing} settings={siteSettings} />
        )}
      </DocPreviewSheet>
    </div>
  )
}
