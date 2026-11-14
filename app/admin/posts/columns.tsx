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
  Newspaper,
  Clock,
  User,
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

export type AppArticle = Doc<"articles">

function SortableHeader<TValue>({
  column,
  children,
  className,
}: {
  column: Column<DataTableFeatures, AppArticle, TValue>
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

const columnHelper = createColumnHelper<DataTableFeatures, AppArticle>()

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

  // Article Title & Slug
// Article / Post Title, Slug & Reading Time
columnHelper.accessor("title", {
  header: ({ column }) => (
    <SortableHeader column={column}>Article / Post</SortableHeader>
  ),
  cell: ({ row }) => {
    const post = row.original

    return (
      <div className="flex w-[400px] min-w-0 items-center gap-3 overflow-hidden">
        {post.coverImage ? (
          <img
            src={post.coverImage}
            alt={post.coverImageAlt || post.title}
            className="size-12 shrink-0 rounded-md border object-cover"
          />
        ) : (
          <div className="flex size-12 shrink-0 items-center justify-center rounded-md border bg-muted text-muted-foreground">
            <Newspaper className="size-5" />
          </div>
        )}

        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          {/* Article Title */}
          <span className="truncate font-medium text-foreground">
            {post.title}
          </span>

          {/* Slug & Reading Time */}
          <div className="flex min-w-0 items-center gap-2 overflow-hidden text-xs text-muted-foreground">
            <span className="truncate font-mono">
              /{post.slug}
            </span>

            {post.readingTime && (
              <span className="flex shrink-0 items-center gap-1">
                <Clock className="size-3" />
                {post.readingTime} min read
              </span>
            )}
          </div>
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
        return <Badge variant="outline">Archived</Badge>
      }
      return <Badge variant="outline" className="text-amber-500">Draft</Badge>
    },
    filterFn: (row, columnId, filterValue: string[]) => {
      if (!filterValue?.length) return true
      return filterValue.includes(row.getValue(columnId))
    },
  }),

  // Featured
  columnHelper.accessor("isFeatured", {
    header: ({ column }) => (
      <SortableHeader column={column}>Featured</SortableHeader>
    ),
    cell: ({ getValue }) => {
      const isFeatured = getValue()
      return isFeatured ? (
        <Badge variant="secondary" className="gap-1">
          <Star className="size-3 fill-amber-400 text-amber-400" />
          Featured
        </Badge>
      ) : (
        <span className="text-xs text-muted-foreground">—</span>
      )
    },
  }),



  // Published Date
  columnHelper.accessor("publishedAt", {
    header: ({ column }) => (
      <SortableHeader column={column}>Date</SortableHeader>
    ),
    cell: ({ getValue }) => {
      const val = getValue()
      if (!val) return <span className="text-xs text-muted-foreground">Draft</span>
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
      const post = row.original
      const meta = table.options.meta as
        | {
            onView?: (post: AppArticle) => void
            onEdit?: (post: AppArticle) => void
            onDelete?: (post: AppArticle) => void
          }
        | undefined

      const copySlug = () => {
        navigator.clipboard.writeText(`/posts/${post.slug}`)
        toast.success("Article link copied to clipboard")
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
                onClick={() => meta?.onView?.(post)}
                className="cursor-pointer gap-2"
              >
                <Eye className="size-4 text-muted-foreground" />
                View Details
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => meta?.onEdit?.(post)}
                className="cursor-pointer gap-2"
              >
                <Pencil className="size-4 text-muted-foreground" />
                Edit Article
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
                onClick={() => meta?.onDelete?.(post)}
                className="cursor-pointer gap-2 text-destructive focus:text-destructive"
              >
                <Trash2 className="size-4" />
                Delete Article
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  }),
])
