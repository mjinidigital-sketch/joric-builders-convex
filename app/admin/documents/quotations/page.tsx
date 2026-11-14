"use client"

import { useState } from "react"
import { useMutation, useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { toast } from "sonner"
import { FileText, LoaderCircle } from "lucide-react"

import { DataTable } from "../../users/data-table"
import { Button } from "@/components/ui/button"
import { DocPreviewSheet } from "../_shared"
import { columns, facets } from "./columns"
import { QuotationFormSheet } from "./quotation-form-sheet"
import { QuotationPreview, quotationPdfChrome } from "./quotation-preview"
import type { Quotation } from "./types"

export default function QuotationsPage() {
  const quotations = useQuery(api.documents.listQuotations)
  const clients = useQuery(api.clients.list)
  const siteSettings = useQuery(api.siteSettings.get, {})
  const createQuote = useMutation(api.documents.createQuotation)
  const updateQuote = useMutation(api.documents.updateQuotation)
  const removeQuote = useMutation(api.documents.removeQuotation)
  const convertQuote = useMutation(api.documents.convertQuotationToInvoice)

  const [sheetOpen, setSheetOpen] = useState(false)
  const [editing, setEditing] = useState<Quotation | null>(null)
  const [viewing, setViewing] = useState<Quotation | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const openCreate = () => {
    setEditing(null)
    setSheetOpen(true)
  }

  const handleSubmit = async (data: Record<string, unknown>) => {
    setSubmitting(true)
    try {
      if (editing) {
        await updateQuote({
          ...(data as Omit<Parameters<typeof updateQuote>[0], "id">),
          id: editing._id as Id<"quotations">,
        })
        toast.success("Quotation updated")
      } else {
        await createQuote(data as Parameters<typeof createQuote>[0])
        toast.success("Quotation created")
      }
      setSheetOpen(false)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="w-full mx-auto p-4 md:p-8">
      <div className="mb-2 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Quotations</h1>
          <p className="text-sm text-muted-foreground">
            Create, send and convert quotations into invoices.
          </p>
        </div>
        <Button onClick={openCreate} className="shrink-0" variant="accent">
          New quotation
        </Button>
      </div>

      {quotations === undefined ? (
        <div className="flex h-64 items-center justify-center">
          <LoaderCircle className="size-6 animate-spin text-muted-foreground" />
        </div>
      ) : quotations.length === 0 ? (
        <div className="flex h-64 flex-col items-center justify-center gap-3 rounded-md border border-dashed">
          <FileText className="size-8 text-muted-foreground" />
          <div className="text-center">
            <p className="font-medium">No quotations yet</p>
            <p className="text-sm text-muted-foreground">
              Create your first quotation to send to a client.
            </p>
          </div>
          <Button variant="outline" onClick={openCreate}>
            New quotation
          </Button>
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={quotations as Quotation[]}
          searchPlaceholder="Search quotations..."
          facets={facets}
          meta={{
            onView: setViewing,
            onEdit: (q: Quotation) => {
              setEditing(q)
              setSheetOpen(true)
            },
            onDelete: async (q: Quotation) => {
              if (!window.confirm(`Delete quotation ${q.quoteNumber}?`)) return
              try {
                await removeQuote({ id: q._id as Id<"quotations"> })
                toast.success("Quotation deleted")
              } catch (err) {
                toast.error(
                  err instanceof Error ? err.message : "Delete failed"
                )
              }
            },
            onConvert: async (q: Quotation) => {
              try {
                await convertQuote({ quotationId: q._id as Id<"quotations"> })
                toast.success("Invoice created from quotation")
              } catch (err) {
                toast.error(
                  err instanceof Error ? err.message : "Conversion failed"
                )
              }
            },
          }}
        />
      )}

      <QuotationFormSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        editing={editing}
        clients={clients}
        submitting={submitting}
        onSubmit={handleSubmit}
      />

      <DocPreviewSheet
        open={viewing !== null}
        onOpenChange={(open) => !open && setViewing(null)}
        title="Quotation"
        docNumber={viewing?.quoteNumber}
        contentClassName="max-w-[210mm] border-0 bg-transparent p-0 shadow-none"
        pdfFileName={viewing ? `quotation-${viewing.quoteNumber}` : undefined}
        pdfChrome={
          viewing ? quotationPdfChrome(viewing, siteSettings) : undefined
        }
      >
        {viewing && (
          <QuotationPreview quote={viewing} settings={siteSettings} />
        )}
      </DocPreviewSheet>
    </div>
  )
}
