"use client"

import { useState } from "react"
import { useMutation, useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { toast } from "sonner"
import { DraftingCompass, LoaderCircle } from "lucide-react"

import { DataTable } from "../../users/data-table"
import { Button } from "@/components/ui/button"
import { DocPreviewSheet } from "../_shared"
import { columns, facets } from "./columns"
import { DesignFormSheet } from "./design-form-sheet"
import { DesignPreview, designPdfChrome } from "./design-preview"
import type { Design } from "./types"

export default function ArchitecturalDesignsPage() {
  const designs = useQuery(api.documents.listArchitecturalDesigns)
  const clients = useQuery(api.clients.list)
  const siteSettings = useQuery(api.siteSettings.get, {})
  const createDesign = useMutation(api.documents.createArchitecturalDesign)
  const updateDesign = useMutation(api.documents.updateArchitecturalDesign)
  const removeDesign = useMutation(api.documents.removeArchitecturalDesign)

  const [sheetOpen, setSheetOpen] = useState(false)
  const [editing, setEditing] = useState<Design | null>(null)
  const [viewing, setViewing] = useState<Design | null>(null)

  const openCreate = () => {
    setEditing(null)
    setSheetOpen(true)
  }

  const handleSubmit = async (data: Record<string, unknown>) => {
    try {
      if (editing) {
        await updateDesign({
          ...data,
          id: editing._id as Id<"architecturalDesigns">,
        } as Parameters<typeof updateDesign>[0])
        toast.success("Design updated")
      } else {
        await createDesign(data as Parameters<typeof createDesign>[0])
        toast.success("Design created")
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
            Architectural Designs
          </h1>
          <p className="text-sm text-muted-foreground">
            Concepts, schematics and construction drawings.
          </p>
        </div>
        <Button onClick={openCreate} className="shrink-0">
          New design
        </Button>
      </div>

      {designs === undefined ? (
        <div className="flex h-64 items-center justify-center">
          <LoaderCircle className="size-6 animate-spin text-muted-foreground" />
        </div>
      ) : designs.length === 0 ? (
        <div className="flex h-64 flex-col items-center justify-center gap-3 rounded-md border border-dashed">
          <DraftingCompass className="size-8 text-muted-foreground" />
          <div className="text-center">
            <p className="font-medium">No designs yet</p>
            <p className="text-sm text-muted-foreground">
              Register your first architectural design.
            </p>
          </div>
          <Button variant="outline" onClick={openCreate}>
            New design
          </Button>
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={designs as Design[]}
          searchPlaceholder="Search designs..."
          facets={facets}
          meta={{
            onView: setViewing,
            onEdit: (d: Design) => {
              setEditing(d)
              setSheetOpen(true)
            },
            onDelete: async (d: Design) => {
              if (!window.confirm(`Delete design ${d.designNumber}?`)) return
              try {
                await removeDesign({ id: d._id as Id<"architecturalDesigns"> })
                toast.success("Design deleted")
              } catch (err) {
                toast.error(
                  err instanceof Error ? err.message : "Delete failed"
                )
              }
            },
          }}
        />
      )}

      <DesignFormSheet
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
        title="Architectural design"
        docNumber={viewing?.designNumber}
        contentClassName="max-w-[210mm] border-0 bg-transparent p-0 shadow-none"
        pdfFileName={
          viewing ? `design-${viewing.designNumber}` : undefined
        }
        pdfChrome={
          viewing ? designPdfChrome(viewing, siteSettings) : undefined
        }
      >
        {viewing && (
          <DesignPreview design={viewing} settings={siteSettings} />
        )}
      </DocPreviewSheet>
    </div>
  )
}
