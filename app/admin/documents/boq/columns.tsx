"use client"

import type { ReactNode } from "react"
import {
  createColumnHelper,
  type Column,
} from "@tanstack/react-table"
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ClipboardList,
  MoreHorizontal,
  Pencil,
  Trash2,
} from "lucide-react"

import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import type { TableFacet } from "../../users/data-table"
import type { DataTableFeatures } from "../../users/data-table-features"
import { StatusBadge, fmtMoney } from "../_shared"
import { statusOptions, type Boq } from "./types"

const columnHelper = createColumnHelper<DataTableFeatures, Boq>()

function SortableHeader<TValue>({
  column,
  children,
  className,
}: {
  column: Column<DataTableFeatures, Boq, TValue>
  children: ReactNode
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

export const columns = columnHelper.columns([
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
  columnHelper.accessor("boqNumber", {
    header: "BOQ #",
    cell: ({ row }) => (
      <span className="font-mono text-xs font-medium">
        {row.getValue("boqNumber")}
      </span>
    ),
  }),
  columnHelper.accessor("title", {
    header: ({ column }) => (
      <SortableHeader column={column}>Title</SortableHeader>
    ),
    cell: ({ row }) => (
      <span className="line-clamp-1 max-w-64">{row.getValue("title")}</span>
    ),
  }),
  columnHelper.accessor("sections", {
    header: "Sections",
    cell: ({ row }) => (
      <span className="text-sm text-muted-foreground">
        {(row.getValue("sections") as unknown[]).length}
      </span>
    ),
    enableSorting: false,
  }),
  columnHelper.accessor("grandTotal", {
    header: ({ column }) => (
      <SortableHeader column={column} className="ml-auto">
        Grand total
      </SortableHeader>
    ),
    cell: ({ row }) => (
      <div className="text-right font-medium">
        {fmtMoney(row.getValue("grandTotal"), row.original.currency)}
      </div>
    ),
    sortFn: "basic",
  }),
  columnHelper.accessor("version", {
    header: "Version",
    cell: ({ row }) => (
      <span className="font-mono text-xs text-muted-foreground">
        {row.getValue("version") ?? "—"}
      </span>
    ),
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
  columnHelper.display({
    id: "actions",
    header: () => <div className="text-right">Actions</div>,
    cell: ({ row, table }) => {
      const boq = row.original
      const meta = table.options.meta as
        | {
            onView?: (b: Boq) => void
            onEdit?: (b: Boq) => void
            onDelete?: (b: Boq) => void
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
                <DropdownMenuItem onClick={() => meta?.onView?.(boq)}>
                  <ClipboardList className="mr-2 size-4" />
                  Preview / Print
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => meta?.onEdit?.(boq)}>
                  <Pencil className="mr-2 size-4" />
                  Edit
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem
                  className="text-destructive"
                  onClick={() => meta?.onDelete?.(boq)}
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

export const facets: TableFacet[] = [
  { columnId: "status", title: "Status", options: statusOptions },
]
