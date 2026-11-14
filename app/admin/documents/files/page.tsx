"use client"

import { useState } from "react"
import { useMutation, useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import type { Doc, Id } from "@/convex/_generated/dataModel"
import { createColumnHelper, type Column } from "@tanstack/react-table"
import { toast } from "sonner"
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  FileText,
  LoaderCircle,
  MoreHorizontal,
  Pencil,
  Trash2,
} from "lucide-react"
import { cn } from "cn"

import { DataTable, type TableFacet } from "../../users/data-table"
import type { DataTableFeatures } from "../../users/data-table-features"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import {
  ClientSelect,
  DocPreviewSheet,
  PreviewField,
  StatusBadge,
  fmtDate,
  type Client,
} from "../_shared"

type GeneralDoc = Doc<"documents">

const columnHelper = createColumnHelper<DataTableFeatures, GeneralDoc>()

function SortableHeader<TValue>({
  column,
  children,
  className,
}: {
  column: Column<DataTableFeatures, GeneralDoc, TValue>
  children: React.ReactNode
  className?: string
}) {
  const sorted = column.getIsSorted()
  return (
    <Button
      variant="ghost"
      size="sm"
      className={cn("-ml-3 h-8", className)}
      onClick={() => column.toggleSorting()}
    >
      {children}
      {sorted === "asc" ? (
        <ArrowUp className="ml-2 size-4" />
      ) : sorted === "desc" ? (
        <ArrowDown className="ml-2 size-4" />
      ) : (
        <ArrowUpDown className="ml-2 size-4 opacity-50" />
      )}
    </Button>
  )
}

const typeLabels: Record<string, string> = {
  permit: "Permit",
  report: "Report",
  specification: "Specification",
  inspection: "Inspection",
  compliance: "Compliance",
  insurance: "Insurance",
  warranty: "Warranty",
  handover: "Handover",
  meeting_minutes: "Meeting minutes",
  progress_report: "Progress report",
  environmental: "Environmental",
  safety: "Safety",
  other: "Other",
}

const columns = columnHelper.columns([
  columnHelper.display({
    id: "select",
    header: ({ table }) => (
      <Checkbox
        aria-label="Select all"
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={
          table.getIsSomePageRowsSelected() &&
          !table.getIsAllPageRowsSelected()
        }
        onCheckedChange={(checked) =>
          table.toggleAllPageRowsSelected(checked === true)
        }
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        aria-label="Select row"
        checked={row.getIsSelected()}
        disabled={!row.getCanSelect()}
        onCheckedChange={(checked) => row.toggleSelected(checked === true)}
      />
    ),
    enableHiding: false,
  }),
  columnHelper.accessor("documentNumber", {
    header: "Doc #",
    cell: ({ row }) => (
      <span className="font-mono text-xs font-medium">
        {row.getValue("documentNumber") ?? "—"}
      </span>
    ),
    enableSorting: false,
  }),
  columnHelper.accessor("title", {
    header: ({ column }) => (
      <SortableHeader column={column}>Title</SortableHeader>
    ),
    cell: ({ row }) => (
      <span className="line-clamp-1 max-w-64">{row.getValue("title")}</span>
    ),
  }),
  columnHelper.accessor("type", {
    header: "Type",
    cell: ({ row }) => (
      <span className="text-sm">
        {typeLabels[row.getValue("type") as string] ??
          (row.getValue("type") as string)}
      </span>
    ),
  }),
  columnHelper.accessor("documentDate", {
    header: ({ column }) => (
      <SortableHeader column={column}>Date</SortableHeader>
    ),
    cell: ({ row }) => (
      <span className="text-sm text-muted-foreground">
        {fmtDate(row.getValue("documentDate"))}
      </span>
    ),
    sortFn: "basic",
  }),
  columnHelper.accessor("expiryDate", {
    header: "Expiry",
    cell: ({ row }) => (
      <span className="text-sm text-muted-foreground">
        {fmtDate(row.getValue("expiryDate"))}
      </span>
    ),
    sortFn: "basic",
  }),
  columnHelper.accessor("status", {
    header: ({ column }) => (
      <SortableHeader column={column}>Status</SortableHeader>
    ),
    cell: ({ row }) => <StatusBadge status={row.getValue("status")} />,
    filterFn: (row, columnId, filterValue) =>
      Array.isArray(filterValue) &&
      (filterValue as string[]).includes(row.getValue(columnId) as string),
  }),
  columnHelper.display({
    id: "actions",
    header: () => <div className="text-right">Actions</div>,
    cell: ({ row, table }) => {
      const doc = row.original
      const meta = table.options.meta as
        | {
            onView?: (d: GeneralDoc) => void
            onEdit?: (d: GeneralDoc) => void
            onDelete?: (d: GeneralDoc) => void
          }
        | undefined
      return (
        <div className="text-right">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant="outline" size="icon" className="size-8" />
              }
            >
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => meta?.onView?.(doc)}>
                  <FileText className="mr-2 size-4" />
                  Preview / Print
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => meta?.onEdit?.(doc)}>
                  <Pencil className="mr-2 size-4" />
                  Edit
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem
                  className="text-destructive"
                  onClick={() => meta?.onDelete?.(doc)}
                >
                  <Trash2 className="mr-2 size-4" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )
    },
    enableSorting: false,
    enableHiding: false,
  }),
])

const statusOptions = [
  { value: "draft", label: "Draft" },
  { value: "active", label: "Active" },
  { value: "expired", label: "Expired" },
  { value: "archived", label: "Archived" },
]

const typeOptions = Object.entries(typeLabels).map(([value, label]) => ({
  value,
  label,
}))

const facets: TableFacet[] = [
  { columnId: "status", title: "Status", options: statusOptions },
  { columnId: "type", title: "Type", options: typeOptions },
]

type FormState = {
  title: string
  type: string
  status: string
  documentDate: string
  expiryDate: string
  issuedBy: string
  version: string
  description: string
  clientId: string
  notes: string
}

const emptyForm: FormState = {
  title: "",
  type: "report",
  status: "draft",
  documentDate: "",
  expiryDate: "",
  issuedBy: "",
  version: "",
  description: "",
  clientId: "",
  notes: "",
}

function toFormState(d: GeneralDoc | null): FormState {
  if (!d) return emptyForm
  const dt = (ts?: number) =>
    ts ? new Date(ts).toISOString().slice(0, 10) : ""
  return {
    title: d.title,
    type: d.type,
    status: d.status,
    documentDate: dt(d.documentDate),
    expiryDate: dt(d.expiryDate),
    issuedBy: d.issuedBy ?? "",
    version: d.version ?? "",
    description: d.description ?? "",
    clientId: d.clientId ?? "",
    notes: d.notes ?? "",
  }
}

export default function DocumentsPage() {
  const docs = useQuery(api.documents.listDocuments)
  const clients = useQuery(api.clients.list)
  const createDoc = useMutation(api.documents.createDocument)
  const updateDoc = useMutation(api.documents.updateDocument)
  const removeDoc = useMutation(api.documents.removeDocument)

  const [sheetOpen, setSheetOpen] = useState(false)
  const [editing, setEditing] = useState<GeneralDoc | null>(null)
  const [viewing, setViewing] = useState<GeneralDoc | null>(null)
  const [form, setForm] = useState<FormState>(emptyForm)
  const [submitting, setSubmitting] = useState(false)

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title.trim()) return toast.error("Title is required")
    setSubmitting(true)
    try {
      const payload = {
        title: form.title.trim(),
        type: form.type as GeneralDoc["type"],
        status: form.status as GeneralDoc["status"],
        ...(form.documentDate
          ? { documentDate: new Date(form.documentDate).getTime() }
          : {}),
        ...(form.expiryDate
          ? { expiryDate: new Date(form.expiryDate).getTime() }
          : {}),
        issuedBy: form.issuedBy || undefined,
        version: form.version || undefined,
        description: form.description || undefined,
        clientId: (form.clientId || undefined) as Id<"clients"> | undefined,
        notes: form.notes || undefined,
      }
      if (editing) {
        await updateDoc({ id: editing._id as Id<"documents">, ...payload })
        toast.success("Document updated")
      } else {
        await createDoc(payload)
        toast.success("Document created")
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
          <h1 className="text-2xl font-bold tracking-tight">Documents</h1>
          <p className="text-sm text-muted-foreground">
            Permits, reports, inspections and compliance files.
          </p>
        </div>
        <Button
          onClick={() => {
            setEditing(null)
            setForm(emptyForm)
            setSheetOpen(true)
          }}
          className="shrink-0"
        >
          New document
        </Button>
      </div>

      {docs === undefined ? (
        <div className="flex h-64 items-center justify-center">
          <LoaderCircle className="size-6 animate-spin text-muted-foreground" />
        </div>
      ) : docs.length === 0 ? (
        <div className="flex h-64 flex-col items-center justify-center gap-3 rounded-md border border-dashed">
          <FileText className="size-8 text-muted-foreground" />
          <div className="text-center">
            <p className="font-medium">No documents yet</p>
            <p className="text-sm text-muted-foreground">
              Upload records for permits, reports and inspections.
            </p>
          </div>
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={docs as GeneralDoc[]}
          searchPlaceholder="Search documents..."
          facets={facets}
          meta={{
            onView: setViewing,
            onEdit: (d: GeneralDoc) => {
              setEditing(d)
              setForm(toFormState(d))
              setSheetOpen(true)
            },
            onDelete: async (d: GeneralDoc) => {
              if (!window.confirm(`Delete "${d.title}"?`)) return
              try {
                await removeDoc({ id: d._id as Id<"documents"> })
                toast.success("Document deleted")
              } catch (err) {
                toast.error(err instanceof Error ? err.message : "Delete failed")
              }
            },
          }}
        />
      )}

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent
          side="right"
          className="flex w-full flex-col gap-0 overflow-y-auto p-0 sm:max-w-2xl"
        >
          <SheetHeader className="border-b px-6 py-5">
            <SheetTitle className="text-lg font-semibold">
              {editing ? `Edit ${editing.title}` : "New document"}
            </SheetTitle>
            <SheetDescription>
              Document number is generated automatically.
            </SheetDescription>
          </SheetHeader>
          <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-5 px-6 py-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="g-title">Title</Label>
                <Input
                  id="g-title"
                  value={form.title}
                  onChange={(e) => set("title", e.target.value)}
                  placeholder="e.g. NEMA environmental permit"
                />
              </div>
              <div className="space-y-2">
                <Label>Type</Label>
                <Select value={form.type} onValueChange={(v) => set("type", String(v))}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {typeOptions.map((o) => (
                      <SelectItem key={o.value} value={o.value}>
                        {o.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={form.status} onValueChange={(v) => set("status", String(v))}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map((o) => (
                      <SelectItem key={o.value} value={o.value}>
                        {o.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Document date</Label>
                <Input
                  type="date"
                  value={form.documentDate}
                  onChange={(e) => set("documentDate", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Expiry date</Label>
                <Input
                  type="date"
                  value={form.expiryDate}
                  onChange={(e) => set("expiryDate", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Issued by</Label>
                <Input
                  value={form.issuedBy}
                  onChange={(e) => set("issuedBy", e.target.value)}
                  placeholder="Issuing authority"
                />
              </div>
              <div className="space-y-2">
                <Label>Version</Label>
                <Input
                  value={form.version}
                  onChange={(e) => set("version", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Client (optional)</Label>
                <ClientSelect
                  value={form.clientId}
                  onChange={(v) => set("clientId", v)}
                  clients={clients as Client[] | undefined}
                  allowNone
                  placeholder="None"
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="g-desc">Description</Label>
                <Textarea
                  id="g-desc"
                  rows={3}
                  value={form.description}
                  onChange={(e) => set("description", e.target.value)}
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="g-notes">Notes</Label>
                <Textarea
                  id="g-notes"
                  rows={2}
                  value={form.notes}
                  onChange={(e) => set("notes", e.target.value)}
                />
              </div>
            </div>
            <div className="sticky bottom-0 -mx-6 mt-auto border-t bg-background px-6 py-4">
              <Button type="submit" className="w-full" disabled={submitting}>
                {submitting && (
                  <LoaderCircle className="mr-2 size-4 animate-spin" />
                )}
                {editing ? "Save changes" : "Create document"}
              </Button>
            </div>
          </form>
        </SheetContent>
      </Sheet>

      <DocPreviewSheet
        open={viewing !== null}
        onOpenChange={(open) => !open && setViewing(null)}
        title={typeLabels[viewing?.type ?? ""] ?? "Document"}
        docNumber={viewing?.documentNumber}
      >
        {viewing && (
          <div className="space-y-6">
            <div className="flex items-start justify-between border-b pb-4">
              <div>
                <h2 className="text-xl font-bold">{viewing.title}</h2>
                <p className="font-mono text-sm text-muted-foreground">
                  {viewing.documentNumber}
                  {viewing.version ? ` · ${viewing.version}` : ""}
                </p>
              </div>
              <StatusBadge status={viewing.status} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <PreviewField label="Type" value={typeLabels[viewing.type]} />
              <PreviewField label="Document date" value={fmtDate(viewing.documentDate)} />
              <PreviewField label="Expiry date" value={fmtDate(viewing.expiryDate)} />
              <PreviewField label="Issued by" value={viewing.issuedBy} />
            </div>
            {viewing.description && (
              <div>
                <p className="mb-1 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                  Description
                </p>
                <p className="whitespace-pre-wrap text-sm">{viewing.description}</p>
              </div>
            )}
            {viewing.notes && (
              <div>
                <p className="mb-1 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                  Notes
                </p>
                <p className="whitespace-pre-wrap text-sm">{viewing.notes}</p>
              </div>
            )}
          </div>
        )}
      </DocPreviewSheet>
    </div>
  )
}
