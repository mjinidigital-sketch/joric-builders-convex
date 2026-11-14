"use client"

import { useState } from "react"
import { useMutation, useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { toast } from "sonner"
import { ClipboardList, LoaderCircle } from "lucide-react"

import { DataTable } from "../../users/data-table"
import { Button } from "@/components/ui/button"
import { DocPreviewSheet } from "../_shared"
import { columns, facets } from "./columns"
import { BoqFormSheet } from "./boq-form-sheet"
import { BoqPreview, boqPdfChrome } from "./boq-preview"
import type { Boq } from "./types"

export default function BoqPage() {
  const boqs = useQuery(api.documents.listBillOfQuantities)
  const clients = useQuery(api.clients.list)
  const siteSettings = useQuery(api.siteSettings.get, {})
  const createBoq = useMutation(api.documents.createBillOfQuantities)
  const updateBoq = useMutation(api.documents.updateBillOfQuantities)
  const removeBoq = useMutation(api.documents.removeBillOfQuantities)

  const [sheetOpen, setSheetOpen] = useState(false)
  const [editing, setEditing] = useState<Boq | null>(null)
  const [viewing, setViewing] = useState<Boq | null>(null)

  const openCreate = () => {
    setEditing(null)
    setSheetOpen(true)
  }

  const handleSubmit = async (data: Record<string, unknown>) => {
    try {
      if (editing) {
        await updateBoq({
          ...data,
          id: editing._id as Id<"billOfQuantities">,
        } as Parameters<typeof updateBoq>[0])
        toast.success("BOQ updated")
      } else {
        await createBoq(data as Parameters<typeof createBoq>[0])
        toast.success("BOQ created")
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed")
      throw err
    }
  }

  return (
    <div className="w-full mx-auto p-4 md:p-8">
      <div className="mb-2 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Bill of Quantities
          </h1>
          <p className="text-sm text-muted-foreground">
            Costed schedules of quantities for projects and contracts.
          </p>
        </div>
        <Button onClick={openCreate} className="shrink-0">
          New BOQ
        </Button>
      </div>

      {boqs === undefined ? (
        <div className="flex h-64 items-center justify-center">
          <LoaderCircle className="size-6 animate-spin text-muted-foreground" />
        </div>
      ) : boqs.length === 0 ? (
        <div className="flex h-64 flex-col items-center justify-center gap-3 rounded-md border border-dashed">
          <ClipboardList className="size-8 text-muted-foreground" />
          <div className="text-center">
            <p className="font-medium">No BOQs yet</p>
            <p className="text-sm text-muted-foreground">
              Create your first bill of quantities.
            </p>
          </div>
          <Button variant="outline" onClick={openCreate}>
            New BOQ
          </Button>
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={boqs as Boq[]}
          searchPlaceholder="Search BOQs..."
          facets={facets}
          meta={{
            onView: setViewing,
            onEdit: (b: Boq) => {
              setEditing(b)
              setSheetOpen(true)
            },
            onDelete: async (b: Boq) => {
              if (!window.confirm(`Delete BOQ ${b.boqNumber}?`)) return
              try {
                await removeBoq({ id: b._id as Id<"billOfQuantities"> })
                toast.success("BOQ deleted")
              } catch (err) {
                toast.error(
                  err instanceof Error ? err.message : "Delete failed"
                )
              }
            },
          }}
        />
      )}

      <BoqFormSheet
        key={editing?._id ?? "new"}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        editing={editing}
        clients={clients}
        onSubmit={handleSubmit}
      />

      <DocPreviewSheet
        open={viewing !== null}
        onOpenChange={(open) => !open && setViewing(null)}
        title="Bill of Quantities"
        docNumber={viewing?.boqNumber}
        contentClassName="max-w-[210mm] border-0 bg-transparent p-0 shadow-none"
        pdfFileName={viewing ? `boq-${viewing.boqNumber}` : undefined}
        pdfChrome={
          viewing ? boqPdfChrome(viewing, siteSettings) : undefined
        }
      >
        {viewing && (
          <BoqPreview boq={viewing} settings={siteSettings} />
        )}
      </DocPreviewSheet>
    </div>
  )
}
