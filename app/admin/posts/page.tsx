"use client"

import { useState } from "react"
import { useQuery, useMutation } from "convex/react"
import { api } from "@/convex/_generated/api"
import { toast } from "sonner"
import { Plus, Newspaper, LoaderCircle } from "lucide-react"

import { columns, type AppArticle } from "./columns"
import { DataTable, type TableFacet } from "./data-table"
import { PostFormSheet } from "./post-form"
import { Button } from "@/components/ui/button"

type PostMeta = {
  onView?: (post: AppArticle) => void
  onEdit?: (post: AppArticle) => void
  onDelete?: (post: AppArticle) => void
}

const facets: TableFacet[] = [
  {
    columnId: "status",
    title: "Status",
    options: [
      { value: "published", label: "Published" },
      { value: "draft", label: "Draft" },
      { value: "archived", label: "Archived" },
    ],
  },
]

export default function PostsPage() {
  const articles = useQuery(api.articles.list)
  const removeArticle = useMutation(api.articles.remove)

  const [sheetOpen, setSheetOpen] = useState(false)
  const [editingPost, setEditingPost] = useState<AppArticle | null>(null)
  const [viewMode, setViewMode] = useState(false)

  const openCreate = () => {
    setEditingPost(null)
    setViewMode(false)
    setSheetOpen(true)
  }

  const openEdit = (post: AppArticle) => {
    setEditingPost(post)
    setViewMode(false)
    setSheetOpen(true)
  }

  const handleDelete = async (post: AppArticle) => {
    if (
      !window.confirm(
        `Delete article "${post.title}"? This cannot be undone.`
      )
    ) {
      return
    }
    try {
      await removeArticle({ id: post._id })
      toast.success("Article deleted")
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to delete article")
    }
  }

  const meta: PostMeta = {
    onView: (post) => {
      setEditingPost(post)
      setViewMode(true)
      setSheetOpen(true)
    },
    onEdit: openEdit,
    onDelete: handleDelete,
  }

  return (
    <div className="w-full mx-auto p-4 md:p-8">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Articles & Posts</h1>
          <p className="text-sm text-muted-foreground">
            Manage construction blog posts, technical articles, market insights, and SEO content.
          </p>
        </div>
        <Button onClick={openCreate} className="shrink-0" variant="accent">
          <Plus className="mr-2 size-4" />
          Write Article
        </Button>
      </div>

      {articles === undefined ? (
        <div className="flex h-64 items-center justify-center">
          <LoaderCircle className="size-6 animate-spin text-muted-foreground" />
        </div>
      ) : articles.length === 0 ? (
        <div className="flex h-64 flex-col items-center justify-center gap-3 rounded-md border border-dashed">
          <Newspaper className="size-8 text-muted-foreground" />
          <div className="text-center">
            <p className="font-medium">No articles yet</p>
            <p className="text-sm text-muted-foreground">
              Publish your first article or industry insight.
            </p>
          </div>
          <Button variant="outline" onClick={openCreate}>
            <Plus className="mr-2 size-4" />
            Write Article
          </Button>
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={articles as AppArticle[]}
          searchPlaceholder="Search articles..."
          facets={facets}
          meta={meta}
        />
      )}

      <PostFormSheet
        open={sheetOpen}
        onOpenChange={(open) => {
          setSheetOpen(open)
          if (!open) setViewMode(false)
        }}
        post={editingPost}
        readOnly={viewMode}
      />
    </div>
  )
}

