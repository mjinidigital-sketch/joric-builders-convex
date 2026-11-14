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
  Building,
  HelpCircle,
  Image as ImageIcon,
  MapPin,
  BarChart3,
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

export type AppProject = Doc<"projects">

function SortableHeader<TValue>({
  column,
  children,
  className,
}: {
  column: Column<DataTableFeatures, AppProject, TValue>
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

const columnHelper = createColumnHelper<DataTableFeatures, AppProject>()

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

  // Project Title & Location
// Project Name, Slug & Location
columnHelper.accessor("title", {
  header: ({ column }) => (
    <SortableHeader column={column}>Project</SortableHeader>
  ),
 cell: ({ row }) => {
    const project = row.original

    return (
      <div className="flex w-[300px] min-w-0 items-center gap-3 overflow-hidden">
        {project.coverImage ? (
          <img
            src={project.coverImage}
            alt={project.coverImageAlt || project.title}
            className="size-11 shrink-0 rounded-md border object-cover"
          />
        ) : (
          <div className="flex size-11 shrink-0 items-center justify-center rounded-md border bg-muted text-muted-foreground">
            <Building className="size-5" />
          </div>
        )}

        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          {/* Project Title */}
          <span className="truncate font-medium text-foreground">
            {project.title}
          </span>

          {/* Slug & Location */}
          <div className="flex min-w-0 items-center gap-2 overflow-hidden text-xs text-muted-foreground">
            <span className="shrink-0 truncate font-mono">
              /{project.slug}
            </span>

            {project.location && (
              <span className="flex min-w-0 items-center gap-1 truncate">
                <MapPin className="size-3 shrink-0" />
                <span className="truncate">{project.location}</span>
              </span>
            )}
          </div>
        </div>
      </div>
    )
  },
}),

  // Construction Status
  columnHelper.accessor("projectStatus", {
    header: ({ column }) => (
      <SortableHeader column={column}>Construction</SortableHeader>
    ),
    cell: ({ getValue }) => {
      const status = getValue()
      switch (status) {
        case "completed":
          return (
            <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              Completed
            </Badge>
          )
        case "in_progress":
          return (
            <Badge variant="outline" className="border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400">
              In Progress
            </Badge>
          )
        case "planning":
          return (
            <Badge variant="outline" className="border-purple-500/30 bg-purple-500/10 text-purple-600 dark:text-purple-400">
              Planning
            </Badge>
          )
        case "on_hold":
          return (
            <Badge variant="outline" className="border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400">
              On Hold
            </Badge>
          )
        case "cancelled":
          return (
            <Badge variant="outline" className="border-destructive/30 bg-destructive/10 text-destructive">
              Cancelled
            </Badge>
          )
        default:
          return <Badge variant="outline">{status}</Badge>
      }
    },
    filterFn: (row, columnId, filterValue: string[]) => {
      if (!filterValue?.length) return true
      return filterValue.includes(row.getValue(columnId))
    },
  }),



  // Client
  columnHelper.accessor("clientName", {
    header: ({ column }) => (
      <SortableHeader column={column}>Client</SortableHeader>
    ),
    cell: ({ getValue }) => (
      <span className="text-xs text-foreground font-medium">
        {getValue() || "—"}
      </span>
    ),
  }),

  // Project Value
  columnHelper.display({
    id: "projectValue",
    header: "Project Value",
    cell: ({ row }) => {
      const p = row.original
      if (!p.projectValue) return <span className="text-xs text-muted-foreground">—</span>
      return (
        <span className="text-xs font-semibold text-foreground">
          {p.currency || "$"} {p.projectValue.toLocaleString()}
        </span>
      )
    },
  }),


  // Actions
  columnHelper.display({
    id: "actions",
    enableHiding: false,
    cell: ({ row, table }) => {
      const project = row.original
      const meta = table.options.meta as
        | {
            onView?: (project: AppProject) => void
            onEdit?: (project: AppProject) => void
            onDelete?: (project: AppProject) => void
          }
        | undefined

      const copySlug = () => {
        navigator.clipboard.writeText(`/projects/${project.slug}`)
        toast.success("Project URL path copied to clipboard")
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
                onClick={() => meta?.onView?.(project)}
                className="cursor-pointer gap-2"
              >
                <Eye className="size-4 text-muted-foreground" />
                View Details
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => meta?.onEdit?.(project)}
                className="cursor-pointer gap-2"
              >
                <Pencil className="size-4 text-muted-foreground" />
                Edit Project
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
                onClick={() => meta?.onDelete?.(project)}
                className="cursor-pointer gap-2 text-destructive focus:text-destructive"
              >
                <Trash2 className="size-4" />
                Delete Project
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  }),
])
