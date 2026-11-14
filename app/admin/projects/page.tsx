"use client"

import { useState } from "react"
import { useQuery, useMutation } from "convex/react"
import { api } from "@/convex/_generated/api"
import { toast } from "sonner"
import { Plus, HardHat, LoaderCircle } from "lucide-react"

import { columns, type AppProject } from "./columns"
import { DataTable, type TableFacet } from "./data-table"
import { ProjectFormSheet } from "./project-form"
import { Button } from "@/components/ui/button"

type ProjectMeta = {
  onView?: (project: AppProject) => void
  onEdit?: (project: AppProject) => void
  onDelete?: (project: AppProject) => void
}

const facets: TableFacet[] = [
  {
    columnId: "projectStatus",
    title: "Progress",
    options: [
      { value: "planning", label: "Planning" },
      { value: "in_progress", label: "In Progress" },
      { value: "completed", label: "Completed" },
      { value: "on_hold", label: "On Hold" },
      { value: "cancelled", label: "Cancelled" },
    ],
  },
  {
    columnId: "status",
    title: "CMS Status",
    options: [
      { value: "published", label: "Published" },
      { value: "draft", label: "Draft" },
      { value: "archived", label: "Archived" },
    ],
  },
]

export default function ProjectsPage() {
  const projects = useQuery(api.projects.list)
  const removeProject = useMutation(api.projects.remove)

  const [sheetOpen, setSheetOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<AppProject | null>(null)
  const [viewingProject, setViewingProject] = useState<AppProject | null>(null)

  const openCreate = () => {
    setEditingProject(null)
    setSheetOpen(true)
  }

  const openEdit = (project: AppProject) => {
    setEditingProject(project)
    setSheetOpen(true)
  }

  const handleDelete = async (project: AppProject) => {
    if (
      !window.confirm(
        `Delete project "${project.title}"? This cannot be undone.`
      )
    ) {
      return
    }
    try {
      await removeProject({ id: project._id })
      toast.success("Project deleted")
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to delete project")
    }
  }

  const meta: ProjectMeta = {
    onView: setViewingProject,
    onEdit: openEdit,
    onDelete: handleDelete,
  }

  return (
    <div className="w-full mx-auto p-4 md:p-8">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Projects</h1>
          <p className="text-sm text-muted-foreground">
            Manage construction portfolio, site progress, metrics, client case studies, and SEO.
          </p>
        </div>
        <Button onClick={openCreate} className="shrink-0" variant="accent">
          <Plus className="mr-2 size-4" />
          Add Project
        </Button>
      </div>

      {projects === undefined ? (
        <div className="flex h-64 items-center justify-center">
          <LoaderCircle className="size-6 animate-spin text-muted-foreground" />
        </div>
      ) : projects.length === 0 ? (
        <div className="flex h-64 flex-col items-center justify-center gap-3 rounded-md border border-dashed">
          <HardHat className="size-8 text-muted-foreground" />
          <div className="text-center">
            <p className="font-medium">No projects found</p>
            <p className="text-sm text-muted-foreground">
              Add your first construction project to showcase your portfolio.
            </p>
          </div>
          <Button variant="outline" onClick={openCreate}>
            <Plus className="mr-2 size-4" />
            Add Project
          </Button>
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={projects as AppProject[]}
          searchPlaceholder="Search projects..."
          facets={facets}
          meta={meta}
        />
      )}

      <ProjectFormSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        project={editingProject}
      />
      <ProjectFormSheet
        open={viewingProject !== null}
        onOpenChange={(open) => {
          if (!open) setViewingProject(null)
        }}
        project={viewingProject}
        readOnly
      />
    </div>
  )
}

