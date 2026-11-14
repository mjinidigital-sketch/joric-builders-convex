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
import { InvoiceFormSheet } from "./invoice-form-sheet"
import { InvoicePreview, invoicePdfChrome } from "./invoice-preview"
import type { Invoice } from "./types"

export default function InvoicesPage() {
  const invoices = useQuery(api.documents.listInvoices)
  const clients = useQuery(api.clients.list)
  const siteSettings = useQuery(api.siteSettings.get, {})
  const createInvoice = useMutation(api.documents.createInvoice)
  const updateInvoice = useMutation(api.documents.updateInvoice)
  const removeInvoice = useMutation(api.documents.removeInvoice)

  const [sheetOpen, setSheetOpen] = useState(false)
  const [editing, setEditing] = useState<Invoice | null>(null)
  const [viewing, setViewing] = useState<Invoice | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const openCreate = () => {
    setEditing(null)
    setSheetOpen(true)
  }

  const handleSubmit = async (data: Record<string, unknown>) => {
    setSubmitting(true)
    try {
      if (editing) {
        await updateInvoice({
          ...(data as Omit<Parameters<typeof updateInvoice>[0], "id">),
          id: editing._id as Id<"invoices">,
        })
        toast.success("Invoice updated")
      } else {
        await createInvoice(data as Parameters<typeof createInvoice>[0])
        toast.success("Invoice created")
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
          <h1 className="text-2xl font-bold tracking-tight">Invoices</h1>
          <p className="text-sm text-muted-foreground">
            Bill clients and track amounts due.
          </p>
        </div>
        <Button onClick={openCreate} className="shrink-0">
          New invoice
        </Button>
      </div>

      {invoices === undefined ? (
        <div className="flex h-64 items-center justify-center">
          <LoaderCircle className="size-6 animate-spin text-muted-foreground" />
        </div>
      ) : invoices.length === 0 ? (
        <div className="flex h-64 flex-col items-center justify-center gap-3 rounded-md border border-dashed">
          <FileText className="size-8 text-muted-foreground" />
          <div className="text-center">
            <p className="font-medium">No invoices yet</p>
            <p className="text-sm text-muted-foreground">
              Create an invoice or convert a quotation.
            </p>
          </div>
          <Button variant="accent" onClick={openCreate}>
            New invoice
          </Button>
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={invoices as Invoice[]}
          searchPlaceholder="Search invoices..."
          facets={facets}
          meta={{
            onView: setViewing,
            onEdit: (inv: Invoice) => {
              setEditing(inv)
              setSheetOpen(true)
            },
            onDelete: async (inv: Invoice) => {
              if (!window.confirm(`Delete invoice ${inv.invoiceNumber}?`)) return
              try {
                await removeInvoice({ id: inv._id as Id<"invoices"> })
                toast.success("Invoice deleted")
              } catch (err) {
                toast.error(
                  err instanceof Error ? err.message : "Delete failed"
                )
              }
            },
          }}
        />
      )}

      <InvoiceFormSheet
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
        title="Invoice"
        docNumber={viewing?.invoiceNumber}
        contentClassName="max-w-[210mm] border-0 bg-transparent p-0 shadow-none"
        pdfFileName={
          viewing ? `invoice-${viewing.invoiceNumber}` : undefined
        }
        pdfChrome={
          viewing ? invoicePdfChrome(viewing, siteSettings) : undefined
        }
      >
        {viewing && (
          <InvoicePreview invoice={viewing} settings={siteSettings} />
        )}
      </DocPreviewSheet>
    </div>
  )
}
