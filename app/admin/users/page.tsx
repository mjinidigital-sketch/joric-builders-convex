"use client"

import { useState } from "react"
import { useQuery, useMutation } from "convex/react"
import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { toast } from "sonner"
import { Plus, Users as UsersIcon, LoaderCircle } from "lucide-react"

import { columns, type AppUser } from "./columns"
import { DataTable, type TableFacet } from "./data-table"
import { UserFormSheet } from "./user-form"
import { UserViewSheet } from "./user-view"
import { Button } from "@/components/ui/button"

type UserMeta = {
  onView?: (user: AppUser) => void
  onEdit?: (user: AppUser) => void
  onDelete?: (user: AppUser) => void
}

const facets: TableFacet[] = [
  {
    columnId: "role",
    title: "Role",
    options: [
      { value: "admin", label: "Admin" },
      { value: "user", label: "User" },
    ],
  },
]

export default function UsersPage() {
  const users = useQuery(api.users.list)
  const removeUser = useMutation(api.users.remove)

  const [sheetOpen, setSheetOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<AppUser | null>(null)
  const [viewingUser, setViewingUser] = useState<AppUser | null>(null)

  const openCreate = () => {
    setEditingUser(null)
    setSheetOpen(true)
  }

  const openEdit = (user: AppUser) => {
    setEditingUser(user)
    setSheetOpen(true)
  }

  const handleDelete = async (user: AppUser) => {
    if (
      !window.confirm(
        `Delete "${user.name}" (${user.email})? This cannot be undone.`
      )
    ) {
      return
    }
    try {
      await removeUser({ id: user._id as Id<"users"> })
      toast.success("User deleted")
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to delete user")
    }
  }

  const meta: UserMeta = {
    onView: setViewingUser,
    onEdit: openEdit,
    onDelete: handleDelete,
  }

  return (
    <div className="w-full mx-auto p-4 md:p-8">
      <div className="mb-2 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Users</h1>
          <p className="text-sm text-muted-foreground">
            Manage user accounts, roles and access across the platform.
          </p>
        </div>
        <Button onClick={openCreate} className="shrink-0" variant="accent">
          <Plus className="mr-2 size-4" />
          Add User
        </Button>
      </div>

      {users === undefined ? (
        <div className="flex h-64 items-center justify-center">
          <LoaderCircle className="size-6 animate-spin text-muted-foreground" />
        </div>
      ) : users.length === 0 ? (
        <div className="flex h-64 flex-col items-center justify-center gap-3 rounded-md border border-dashed">
          <UsersIcon className="size-8 text-muted-foreground" />
          <div className="text-center">
            <p className="font-medium">No users yet</p>
            <p className="text-sm text-muted-foreground">
              Add your first user to get started.
            </p>
          </div>
          <Button variant="outline" onClick={openCreate}>
            <Plus className="mr-2 size-4" />
            Add User
          </Button>
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={users as AppUser[]}
          searchPlaceholder="Search users..."
          facets={facets}
          meta={meta}
        />
      )}

      <UserFormSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        user={editingUser}
      />
      <UserViewSheet
        open={viewingUser !== null}
        onOpenChange={(open) => {
          if (!open) setViewingUser(null)
        }}
        user={viewingUser}
      />
    </div>
  )
}
