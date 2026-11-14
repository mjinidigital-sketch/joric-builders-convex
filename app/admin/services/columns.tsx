"use client"

import { createColumnHelper, type Column } from "@tanstack/react-table"
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Eye,
  MoreHorizontal,
  Pencil,
  Trash2,
  Copy,
  Star,
  Layers,
  HelpCircle,
  Image as ImageIcon,
} from "lucide-react"
import { cn } from "cn"
import type { Doc } from "@/convex/_generated/dataModel"
import { toast } from "sonner"

import { type DataTableFeatures } from "./data-table-features"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"

export type AppService = Doc<"services">

function SortableHeader<TValue>({
  column,
  children,
  className,
}: {
  column: Column<DataTableFeatures, AppService, TValue>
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

const columnHelper = createColumnHelper<DataTableFeatures, AppService>()

export const columns = columnHelper.columns([
  // Select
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
    enableSorting: false,
    enableHiding: false,
  }),

  // Service Name & Slug
// Service Name & Slug
columnHelper.accessor("title", {
  header: ({ column }) => (
    <SortableHeader column={column}>Service</SortableHeader>
  ),
  cell: ({ row }) => {
    const service = row.original

    return (
      <div className="flex w-[280px] min-w-0 items-center gap-3 overflow-hidden">
        {service.coverImage ? (
          <img
            src={service.coverImage}
            alt={service.coverImageAlt || service.title}
            className="size-10 shrink-0 rounded-md border object-cover"
          />
        ) : (
          <div className="flex size-10 shrink-0 items-center justify-center rounded-md border bg-muted text-muted-foreground">
            <Layers className="size-5" />
          </div>
        )}

        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <span className="truncate font-medium text-foreground">
            {service.title}
          </span>

          <span className="truncate font-mono text-xs text-muted-foreground">
            /{service.slug}
          </span>
        </div>
      </div>
    )
  },
}),

  // Status
  columnHelper.accessor("status", {
    header: ({ column }) => (
      <SortableHeader column={column}>Status</SortableHeader>
    ),
    cell: ({ getValue }) => {
      const status = getValue()
      if (status === "published") {
        return (
          <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            Published
          </Badge>
        )
      }
      if (status === "archived") {
        return (
          <Badge variant="outline" className="border-zinc-500/30 bg-zinc-500/10 text-zinc-600 dark:text-zinc-400">
            Archived
          </Badge>
        )
      }
      return (
        <Badge variant="outline" className="border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400">
          Draft
        </Badge>
      )
    },
    filterFn: (row, columnId, filterValue: string[]) => {
      if (!filterValue?.length) return true
      return filterValue.includes(row.getValue(columnId))
    },
  }),



  // Pricing
  columnHelper.display({
    id: "pricing",
    header: "Starting Price",
    cell: ({ row }) => {
      const s = row.original
      if (!s.startingPrice && !s.pricingNote) return <span className="text-xs text-muted-foreground">—</span>
      return (
        <div className="text-xs">
          {s.startingPrice ? (
            <span className="font-medium text-foreground">
              {s.currency || "$"} {s.startingPrice.toLocaleString()}
            </span>
          ) : null}
          {s.pricingNote && (
            <p className="text-[11px] text-muted-foreground truncate max-w-[120px]">
              {s.pricingNote}
            </p>
          )}
        </div>
      )
    },
  }),

  // Sort Order
  columnHelper.accessor("sortOrder", {
    header: ({ column }) => (
      <SortableHeader column={column}>Order</SortableHeader>
    ),
    cell: ({ getValue }) => (
      <span className="text-xs text-muted-foreground">
        {getValue() ?? 0}
      </span>
    ),
  }),

  // Published Date
  columnHelper.accessor("publishedAt", {
    header: ({ column }) => (
      <SortableHeader column={column}>Published</SortableHeader>
    ),
    cell: ({ getValue }) => {
      const val = getValue()
      if (!val) return <span className="text-xs text-muted-foreground">Unpublished</span>
      return (
        <span className="text-xs text-muted-foreground">
          {new Date(val).toLocaleDateString(undefined, {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </span>
      )
    },
  }),

  // Actions
  columnHelper.display({
    id: "actions",
    enableHiding: false,
    cell: ({ row, table }) => {
      const service = row.original
      const meta = table.options.meta as
        | {
            onView?: (service: AppService) => void
            onEdit?: (service: AppService) => void
            onDelete?: (service: AppService) => void
          }
        | undefined

      const copySlug = () => {
        navigator.clipboard.writeText(`/services/${service.slug}`)
        toast.success("Service URL copied to clipboard")
      }

      return (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                className="size-8 p-0"
              />
            }
          >
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="size-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="text-xs text-muted-foreground">
                Actions
              </DropdownMenuLabel>
              <DropdownMenuItem
                onClick={() => meta?.onView?.(service)}
                className="cursor-pointer gap-2"
              >
                <Eye className="size-4 text-muted-foreground" />
                View Details
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => meta?.onEdit?.(service)}
                className="cursor-pointer gap-2"
              >
                <Pencil className="size-4 text-muted-foreground" />
                Edit Service
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={copySlug}
                className="cursor-pointer gap-2"
              >
                <Copy className="size-4 text-muted-foreground" />
                Copy URL Path
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem
                onClick={() => meta?.onDelete?.(service)}
                className="cursor-pointer gap-2 text-destructive focus:text-destructive"
              >
                <Trash2 className="size-4" />
                Delete Service
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  }),
])
