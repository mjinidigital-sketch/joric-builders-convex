"use client"

import { useState } from "react"
import { useMutation, useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { toast } from "sonner"
import { FileSignature, LoaderCircle } from "lucide-react"

import { DataTable } from "../../users/data-table"
import { Button } from "@/components/ui/button"
import { DocPreviewSheet } from "../_shared"
import { columns, facets } from "./columns"
import { ContractFormSheet } from "./contract-form-sheet"
import { ContractPreview, contractPdfChrome } from "./contract-preview"
import type { Contract } from "./types"

export default function ContractsPage() {
  const contracts = useQuery(api.documents.listContracts)
  const clients = useQuery(api.clients.list)
  const siteSettings = useQuery(api.siteSettings.get, {})
  const createContract = useMutation(api.documents.createContract)
  const updateContract = useMutation(api.documents.updateContract)
  const removeContract = useMutation(api.documents.removeContract)

  const [sheetOpen, setSheetOpen] = useState(false)
  const [editing, setEditing] = useState<Contract | null>(null)
  const [viewing, setViewing] = useState<Contract | null>(null)

  const openCreate = () => {
    setEditing(null)
    setSheetOpen(true)
  }

  const handleSubmit = async (data: Record<string, unknown>) => {
    try {
      if (editing) {
        await updateContract({
          ...data,
          id: editing._id as Id<"contracts">,
        } as Parameters<typeof updateContract>[0])
        toast.success("Contract updated")
      } else {
        await createContract(data as Parameters<typeof createContract>[0])
        toast.success("Contract created")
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
          <h1 className="text-2xl font-bold tracking-tight">Contracts</h1>
          <p className="text-sm text-muted-foreground">
            Construction, supply and service agreements.
          </p>
        </div>
        <Button onClick={openCreate} className="shrink-0" variant="accent">
          New contract
        </Button>
      </div>

      {contracts === undefined ? (
        <div className="flex h-64 items-center justify-center">
          <LoaderCircle className="size-6 animate-spin text-muted-foreground" />
        </div>
      ) : contracts.length === 0 ? (
        <div className="flex h-64 flex-col items-center justify-center gap-3 rounded-md border border-dashed">
          <FileSignature className="size-8 text-muted-foreground" />
          <div className="text-center">
            <p className="font-medium">No contracts yet</p>
            <p className="text-sm text-muted-foreground">
              Draft your first client contract.
            </p>
          </div>
          <Button variant="outline" onClick={openCreate}>
            New contract
          </Button>
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={contracts as Contract[]}
          searchPlaceholder="Search contracts..."
          facets={facets}
          meta={{
            onView: setViewing,
            onEdit: (c: Contract) => {
              setEditing(c)
              setSheetOpen(true)
            },
            onDelete: async (c: Contract) => {
              if (!window.confirm(`Delete contract ${c.contractNumber}?`)) return
              try {
                await removeContract({ id: c._id as Id<"contracts"> })
                toast.success("Contract deleted")
              } catch (err) {
                toast.error(
                  err instanceof Error ? err.message : "Delete failed"
                )
              }
            },
          }}
        />
      )}

      <ContractFormSheet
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
        title="Contract"
        docNumber={viewing?.contractNumber}
        contentClassName="max-w-[210mm] border-0 bg-transparent p-0 shadow-none"
        pdfFileName={
          viewing ? `contract-${viewing.contractNumber}` : undefined
        }
        pdfChrome={
          viewing ? contractPdfChrome(viewing, siteSettings) : undefined
        }
      >
        {viewing && (
          <ContractPreview contract={viewing} settings={siteSettings} />
        )}
      </DocPreviewSheet>
    </div>
  )
}
