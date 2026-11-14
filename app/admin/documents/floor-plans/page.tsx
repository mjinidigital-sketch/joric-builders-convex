"use client"

import { useState } from "react"
import { useMutation, useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { toast } from "sonner"
import { Home, LoaderCircle } from "lucide-react"

import { DataTable } from "../../users/data-table"
import { Button } from "@/components/ui/button"
import { DocPreviewSheet } from "../_shared"
import { columns, facets } from "./columns"
import { FloorPlanFormSheet } from "./floor-plan-form-sheet"
import { FloorPlanPreview, floorPlanPdfChrome } from "./floor-plan-preview"
import type { FloorPlan } from "./types"

export default function FloorPlansPage() {
  const plans = useQuery(api.documents.listFloorPlans)
  const clients = useQuery(api.clients.list)
  const siteSettings = useQuery(api.siteSettings.get, {})
  const createPlan = useMutation(api.documents.createFloorPlan)
  const updatePlan = useMutation(api.documents.updateFloorPlan)
  const removePlan = useMutation(api.documents.removeFloorPlan)

  const [sheetOpen, setSheetOpen] = useState(false)
  const [editing, setEditing] = useState<FloorPlan | null>(null)
  const [viewing, setViewing] = useState<FloorPlan | null>(null)

  const openCreate = () => {
    setEditing(null)
    setSheetOpen(true)
  }

  const handleSubmit = async (data: Record<string, unknown>) => {
    try {
      if (editing) {
        await updatePlan({
          ...data,
          id: editing._id as Id<"floorPlans">,
        } as Parameters<typeof updatePlan>[0])
        toast.success("Floor plan updated")
      } else {
        await createPlan(data as Parameters<typeof createPlan>[0])
        toast.success("Floor plan created")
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
          <h1 className="text-2xl font-bold tracking-tight">Floor Plans</h1>
          <p className="text-sm text-muted-foreground">
            Level layouts, areas and room schedules.
          </p>
        </div>
        <Button onClick={openCreate} className="shrink-0">
          New floor plan
        </Button>
      </div>

      {plans === undefined ? (
        <div className="flex h-64 items-center justify-center">
          <LoaderCircle className="size-6 animate-spin text-muted-foreground" />
        </div>
      ) : plans.length === 0 ? (
        <div className="flex h-64 flex-col items-center justify-center gap-3 rounded-md border border-dashed">
          <Home className="size-8 text-muted-foreground" />
          <div className="text-center">
            <p className="font-medium">No floor plans yet</p>
            <p className="text-sm text-muted-foreground">
              Add floor plans for your projects.
            </p>
          </div>
          <Button variant="outline" onClick={openCreate}>
            New floor plan
          </Button>
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={plans as FloorPlan[]}
          searchPlaceholder="Search floor plans..."
          facets={facets}
          meta={{
            onView: setViewing,
            onEdit: (p: FloorPlan) => {
              setEditing(p)
              setSheetOpen(true)
            },
            onDelete: async (p: FloorPlan) => {
              if (!window.confirm(`Delete floor plan ${p.planNumber}?`)) return
              try {
                await removePlan({ id: p._id as Id<"floorPlans"> })
                toast.success("Floor plan deleted")
              } catch (err) {
                toast.error(
                  err instanceof Error ? err.message : "Delete failed"
                )
              }
            },
          }}
        />
      )}

      <FloorPlanFormSheet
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
        title="Floor plan"
        docNumber={viewing?.planNumber}
        contentClassName="max-w-[210mm] border-0 bg-transparent p-0 shadow-none"
        pdfFileName={
          viewing ? `floor-plan-${viewing.planNumber}` : undefined
        }
        pdfChrome={
          viewing ? floorPlanPdfChrome(viewing, siteSettings) : undefined
        }
      >
        {viewing && (
          <FloorPlanPreview plan={viewing} settings={siteSettings} />
        )}
      </DocPreviewSheet>
    </div>
  )
}
