"use client"

import { createColumnHelper, type Column } from "@tanstack/react-table"
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Eye,
  Mail,
  MoreHorizontal,
  Pencil,
  Trash2,
} from "lucide-react"
import { cn } from "cn"
import type { Doc } from "@/convex/_generated/dataModel"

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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export type AppUser = Doc<"users"> & {
  profileImageUrl?: string | null
}

function SortableHeader<TValue>({
  column,
  children,
  className,
}: {
  column: Column<DataTableFeatures, AppUser, TValue>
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

const columnHelper = createColumnHelper<DataTableFeatures, AppUser>()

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
  columnHelper.accessor("name", {
    header: ({ column }) => (
      <SortableHeader column={column}>Name</SortableHeader>
    ),
    cell: ({ row }) => {
      const user = row.original
      const initials =
        user.name
          ?.trim()
          .split(/\s+/)
          .map((part) => part[0])
          .join("")
          .toUpperCase()
          .slice(0, 2) || "U"
      return (
        <div className="flex items-center gap-3">
          <Avatar className="size-8 rounded-full border">
            <AvatarImage
              src={user.profileImageUrl ?? user.profileImage ?? undefined}
              alt={user.imageAlt || user.name}
            />
            <AvatarFallback className="rounded-full bg-primary/10 text-xs font-semibold text-primary">
              {initials}
            </AvatarFallback>
          </Avatar>
          <span className="font-medium">{user.name}</span>
        </div>
      )
    },
  }),
  columnHelper.accessor("email", {
    header: ({ column }) => (
      <SortableHeader column={column}>Email</SortableHeader>
    ),
    cell: ({ row }) => (
      <span className="text-muted-foreground">{row.getValue("email")}</span>
    ),
  }),
  columnHelper.accessor("mobile", {
    header: "Phone",
    cell: ({ row }) => (
      <span className="text-muted-foreground">
        {row.getValue("mobile") ?? "—"}
      </span>
    ),
  }),
  columnHelper.accessor("role", {
    header: ({ column }) => (
      <SortableHeader column={column}>Role</SortableHeader>
    ),
    cell: ({ row }) => {
      const role = row.getValue("role") as AppUser["role"]
      return (
        <Badge
          variant={role === "admin" ? "default" : "secondary"}
          className="capitalize"
        >
          {role}
        </Badge>
      )
    },
    filterFn: (row, columnId, filterValue) =>
      Array.isArray(filterValue) &&
      (filterValue as string[]).includes(row.getValue(columnId) as string),
  }),
  columnHelper.accessor((row) => row._creationTime, {
    id: "created",
    header: ({ column }) => (
      <SortableHeader column={column}>Joined</SortableHeader>
    ),
    cell: ({ getValue }) => (
      <span className="text-muted-foreground">
        {new Date(getValue<number>()).toLocaleDateString("en-KE", {
          year: "numeric",
          month: "short",
          day: "numeric",
        })}
      </span>
    ),
  }),
  columnHelper.display({
    id: "actions",
    header: () => <div className="text-right">Actions</div>,
    cell: ({ row, table }) => {
      const user = row.original
      const meta = table.options.meta as
        | {
            onView?: (user: AppUser) => void
            onEdit?: (user: AppUser) => void
            onDelete?: (user: AppUser) => void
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
                <DropdownMenuItem onClick={() => meta?.onView?.(user)}>
                  <Eye className="mr-2 size-4" />
                  View details
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => navigator.clipboard.writeText(user.email)}
                >
                  <Mail className="mr-2 size-4" />
                  Copy email
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => meta?.onEdit?.(user)}>
                  <Pencil className="mr-2 size-4" />
                  Edit user
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem
                  variant="destructive"
                  onClick={() => meta?.onDelete?.(user)}
                >
                  <Trash2 className="mr-2 size-4" />
                  Delete user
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
