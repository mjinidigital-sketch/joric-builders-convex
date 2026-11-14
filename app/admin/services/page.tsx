"use client"

import { useState } from "react"
import { useQuery, useMutation } from "convex/react"
import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { toast } from "sonner"
import { Plus, Layers, LoaderCircle } from "lucide-react"

import { columns, type AppService } from "./columns"
import { DataTable, type TableFacet } from "./data-table"
import { ServiceFormSheet } from "./service-form"
import { Button } from "@/components/ui/button"

type ServiceMeta = {
  onView?: (service: AppService) => void
  onEdit?: (service: AppService) => void
  onDelete?: (service: AppService) => void
}

const facets: TableFacet[] = [
  {
    columnId: "status",
    title: "Status",
    options: [
      { value: "published", label: "Published" },
      { value: "draft", label: "Draft" },
      { value: "archived", label: "Archived" },
    ],
  },
]

export default function ServicesPage() {
  const services = useQuery(api.services.list)
  const removeService = useMutation(api.services.remove)

  const [sheetOpen, setSheetOpen] = useState(false)
  const [editingService, setEditingService] = useState<AppService | null>(null)
  const [viewingService, setViewingService] = useState<AppService | null>(null)

  const openCreate = () => {
    setEditingService(null)
    setSheetOpen(true)
  }

  const openEdit = (service: AppService) => {
    setEditingService(service)
    setSheetOpen(true)
  }

  const handleDelete = async (service: AppService) => {
    if (
      !window.confirm(
        `Delete service "${service.title}"? This cannot be undone.`
      )
    ) {
      return
    }
    try {
      await removeService({ id: service._id })
      toast.success("Service deleted")
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to delete service")
    }
  }

  const meta: ServiceMeta = {
    onView: setViewingService,
    onEdit: openEdit,
    onDelete: handleDelete,
  }

  return (
    <div className="w-full mx-auto p-4 md:p-8">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Services</h1>
          <p className="text-sm text-muted-foreground">
            Manage construction services, landing pages, FAQs, galleries, and SEO settings.
          </p>
        </div>
        <Button onClick={openCreate} className="shrink-0" variant="accent">
          <Plus className="mr-2 size-4" />
          Add Service
        </Button>
      </div>

      {services === undefined ? (
        <div className="flex h-64 items-center justify-center">
          <LoaderCircle className="size-6 animate-spin text-muted-foreground" />
        </div>
      ) : services.length === 0 ? (
        <div className="flex h-64 flex-col items-center justify-center gap-3 rounded-md border border-dashed">
          <Layers className="size-8 text-muted-foreground" />
          <div className="text-center">
            <p className="font-medium">No services found</p>
            <p className="text-sm text-muted-foreground">
              Add your first construction service to start marketing.
            </p>
          </div>
          <Button variant="outline" onClick={openCreate}>
            <Plus className="mr-2 size-4" />
            Add Service
          </Button>
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={services as AppService[]}
          searchPlaceholder="Search services..."
          facets={facets}
          meta={meta}
        />
      )}

      <ServiceFormSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        service={editingService}
      />
      <ServiceFormSheet
        open={viewingService !== null}
        onOpenChange={(open) => {
          if (!open) setViewingService(null)
        }}
        service={viewingService}
        readOnly
      />
    </div>
  )
}

