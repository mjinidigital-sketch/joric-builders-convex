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
  Building2,
  LoaderCircle,
  Mail,
  MoreHorizontal,
  Pencil,
  Trash2,
  Users,
} from "lucide-react"
import { cn } from "cn"

import { DataTable, type TableFacet } from "../users/data-table"
import type { DataTableFeatures } from "../users/data-table-features"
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
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { StatusBadge } from "../documents/_shared"

type Client = Doc<"clients">

const columnHelper = createColumnHelper<DataTableFeatures, Client>()

function SortableHeader<TValue>({
  column,
  children,
  className,
}: {
  column: Column<DataTableFeatures, Client, TValue>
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
  columnHelper.accessor("name", {
    header: ({ column }) => (
      <SortableHeader column={column}>Client</SortableHeader>
    ),
    cell: ({ row }) => {
      const client = row.original
      const display = client.companyName ?? client.name
      const initials = display
        .split(/\s+/)
        .map((p) => p[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
      return (
        <div className="flex items-center gap-3">
          <Avatar className="size-8 rounded-full border">
            <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="font-medium">{display}</div>
            <div className="text-xs text-muted-foreground">{client.email}</div>
          </div>
        </div>
      )
    },
  }),
  columnHelper.accessor("type", {
    header: "Type",
    cell: ({ row }) => (
      <span className="flex items-center gap-1.5 text-sm capitalize">
        {row.original.type === "company" ? (
          <Building2 className="size-3.5 text-muted-foreground" />
        ) : (
          <Users className="size-3.5 text-muted-foreground" />
        )}
        {row.getValue("type")}
      </span>
    ),
  }),
  columnHelper.accessor("contactPerson", {
    header: "Contact person",
    cell: ({ row }) => (
      <span className="text-sm text-muted-foreground">
        {row.getValue("contactPerson") ?? "—"}
      </span>
    ),
    enableSorting: false,
  }),
  columnHelper.accessor("phone", {
    header: "Phone",
    cell: ({ row }) => (
      <span className="text-sm text-muted-foreground">
        {row.original.phone ?? row.original.mobile ?? "—"}
      </span>
    ),
    enableSorting: false,
  }),
  columnHelper.accessor("billingAddress", {
    header: "Location",
    cell: ({ row }) => {
      const addr = row.original.billingAddress
      return (
        <span className="text-sm text-muted-foreground">
          {[addr?.city, addr?.country].filter(Boolean).join(", ") || "—"}
        </span>
      )
    },
    enableSorting: false,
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
  columnHelper.accessor("totalInvoiced", {
    header: ({ column }) => (
      <SortableHeader column={column} className="ml-auto">
        Invoiced
      </SortableHeader>
    ),
    cell: ({ row }) => {
      const total = row.original.totalInvoiced
      return (
        <div className="text-right">
          {total != null ? (
            <span className="font-medium">
              {new Intl.NumberFormat("en-KE", {
                style: "currency",
                currency: row.original.currency ?? "KES",
                maximumFractionDigits: 0,
              }).format(total)}
            </span>
          ) : (
            <span className="text-muted-foreground">—</span>
          )}
        </div>
      )
    },
    sortFn: "basic",
  }),
  columnHelper.display({
    id: "actions",
    header: () => <div className="text-right">Actions</div>,
    cell: ({ row, table }) => {
      const client = row.original
      const meta = table.options.meta as
        | {
            onEdit?: (c: Client) => void
            onDelete?: (c: Client) => void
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
                <DropdownMenuItem
                  onClick={() =>
                    navigator.clipboard.writeText(client.email)
                  }
                >
                  <Mail className="mr-2 size-4" />
                  Copy email
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => meta?.onEdit?.(client)}>
                  <Pencil className="mr-2 size-4" />
                  Edit
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem
                  className="text-destructive"
                  onClick={() => meta?.onDelete?.(client)}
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
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
  { value: "prospect", label: "Prospect" },
  { value: "vip", label: "VIP" },
]

const typeOptions = [
  { value: "individual", label: "Individual" },
  { value: "company", label: "Company" },
]

const facets: TableFacet[] = [
  { columnId: "status", title: "Status", options: statusOptions },
  { columnId: "type", title: "Type", options: typeOptions },
]

type FormState = {
  type: "individual" | "company"
  name: string
  companyName: string
  email: string
  phone: string
  mobile: string
  contactPerson: string
  status: "active" | "inactive" | "prospect" | "vip"
  street: string
  city: string
  country: string
  notes: string
}

const emptyForm: FormState = {
  type: "company",
  name: "",
  companyName: "",
  email: "",
  phone: "",
  mobile: "",
  contactPerson: "",
  status: "active",
  street: "",
  city: "",
  country: "",
  notes: "",
}

function toFormState(c: Client | null): FormState {
  if (!c) return emptyForm
  return {
    type: c.type,
    name: c.name,
    companyName: c.companyName ?? "",
    email: c.email,
    phone: c.phone ?? "",
    mobile: c.mobile ?? "",
    contactPerson: c.contactPerson ?? "",
    status: c.status,
    street: c.billingAddress?.street ?? "",
    city: c.billingAddress?.city ?? "",
    country: c.billingAddress?.country ?? "",
    notes: c.notes ?? "",
  }
}

export default function ClientsPage() {
  const clients = useQuery(api.clients.list)
  const createClient = useMutation(api.clients.create)
  const updateClient = useMutation(api.clients.update)
  const removeClient = useMutation(api.clients.remove)

  const [sheetOpen, setSheetOpen] = useState(false)
  const [editing, setEditing] = useState<Client | null>(null)
  const [form, setForm] = useState<FormState>(emptyForm)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [submitting, setSubmitting] = useState(false)

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs: typeof errors = {}
    if (!form.name.trim() && !form.companyName.trim())
      errs.name = "Name or company name is required"
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email))
      errs.email = "Valid email is required"
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    setSubmitting(true)
    try {
      const payload = {
        type: form.type,
        name: (form.companyName.trim() || form.name.trim()),
        companyName: form.companyName.trim() || undefined,
        email: form.email.trim(),
        phone: form.phone || undefined,
        mobile: form.mobile || undefined,
        contactPerson: form.contactPerson || undefined,
        status: form.status,
        street: form.street || undefined,
        city: form.city || undefined,
        country: form.country || undefined,
        notes: form.notes || undefined,
      }
      if (editing) {
        await updateClient({ id: editing._id as Id<"clients">, ...payload })
        toast.success("Client updated")
      } else {
        await createClient(payload)
        toast.success("Client created")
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
          <h1 className="text-2xl font-bold tracking-tight">Clients</h1>
          <p className="text-sm text-muted-foreground">
            Customers and companies you quote, invoice and contract with.
          </p>
        </div>
        <Button
          onClick={() => {
            setEditing(null)
            setForm(emptyForm)
            setErrors({})
            setSheetOpen(true)
          }}
          className="shrink-0"
          variant="accent"
        >
          New client
        </Button>
      </div>

      {clients === undefined ? (
        <div className="flex h-64 items-center justify-center">
          <LoaderCircle className="size-6 animate-spin text-muted-foreground" />
        </div>
      ) : clients.length === 0 ? (
        <div className="flex h-64 flex-col items-center justify-center gap-3 rounded-md border border-dashed">
          <Users className="size-8 text-muted-foreground" />
          <div className="text-center">
            <p className="font-medium">No clients yet</p>
            <p className="text-sm text-muted-foreground">
              Add your first client to start quoting and invoicing.
            </p>
          </div>
          <Button
            variant="outline"
            onClick={() => {
              setEditing(null)
              setForm(emptyForm)
              setSheetOpen(true)
            }}
          >
            New client
          </Button>
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={clients}
          searchPlaceholder="Search clients..."
          facets={facets}
          meta={{
            onEdit: (c: Client) => {
              setEditing(c)
              setForm(toFormState(c))
              setErrors({})
              setSheetOpen(true)
            },
            onDelete: async (c: Client) => {
              if (
                !window.confirm(
                  `Delete client "${c.companyName ?? c.name}"? This cannot be undone.`
                )
              )
                return
              try {
                await removeClient({ id: c._id as Id<"clients"> })
                toast.success("Client deleted")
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
              {editing ? "Edit client" : "New client"}
            </SheetTitle>
            <SheetDescription>
              Client details used across quotations, invoices and contracts.
            </SheetDescription>
          </SheetHeader>
          <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-5 px-6 py-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Type</Label>
                <Select
                  value={form.type}
                  onValueChange={(v) =>
                    set("type", v as FormState["type"])
                  }
                >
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
                <Select
                  value={form.status}
                  onValueChange={(v) =>
                    set("status", v as FormState["status"])
                  }
                >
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
                <Label htmlFor="cl-name">
                  {form.type === "company" ? "Contact name" : "Full name"}
                </Label>
                <Input
                  id="cl-name"
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                  placeholder={
                    form.type === "company" ? "Jane Doe" : "John Doe"
                  }
                />
                {errors.name && (
                  <p className="text-xs text-destructive">{errors.name}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="cl-company">
                  {form.type === "company" ? "Company name" : "Company (optional)"}
                </Label>
                <Input
                  id="cl-company"
                  value={form.companyName}
                  onChange={(e) => set("companyName", e.target.value)}
                  placeholder="Acme Construction Ltd"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cl-email">Email</Label>
                <Input
                  id="cl-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                  placeholder="client@example.com"
                />
                {errors.email && (
                  <p className="text-xs text-destructive">{errors.email}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="cl-phone">Phone</Label>
                <Input
                  id="cl-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  placeholder="+254 700 000 000"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cl-mobile">Mobile</Label>
                <Input
                  id="cl-mobile"
                  type="tel"
                  value={form.mobile}
                  onChange={(e) => set("mobile", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cl-contact">Contact person</Label>
                <Input
                  id="cl-contact"
                  value={form.contactPerson}
                  onChange={(e) => set("contactPerson", e.target.value)}
                  placeholder="Primary contact"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cl-city">City</Label>
                <Input
                  id="cl-city"
                  value={form.city}
                  onChange={(e) => set("city", e.target.value)}
                  placeholder="Nairobi"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cl-country">Country</Label>
                <Input
                  id="cl-country"
                  value={form.country}
                  onChange={(e) => set("country", e.target.value)}
                  placeholder="Kenya"
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="cl-street">Street address</Label>
                <Input
                  id="cl-street"
                  value={form.street}
                  onChange={(e) => set("street", e.target.value)}
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="cl-notes">Notes</Label>
                <Textarea
                  id="cl-notes"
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
                {editing ? "Save changes" : "Create client"}
              </Button>
            </div>
          </form>
        </SheetContent>
      </Sheet>
    </div>
  )
}
