"use client"

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import type { Doc } from "@/convex/_generated/dataModel"
import {
  Newspaper,
  Star,
  Globe,
  ExternalLink,
  Clock,
  User,
  Calendar,
} from "lucide-react"

type AppArticle = Doc<"articles">

function Field({
  label,
  value,
  mono = false,
}: {
  label: string
  value?: string | number | null
  mono?: boolean
}) {
  return (
    <div className="space-y-1">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <p className={`text-sm text-foreground ${mono ? "font-mono text-xs" : ""}`}>
        {value ?? "—"}
      </p>
    </div>
  )
}

export function PostViewSheet({
  open,
  onOpenChange,
  post,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  post: AppArticle | null
}) {
  if (!post) return null

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full md:w-1/2 data-[side=right]:w-full md:data-[side=right]:w-1/2 data-[side=right]:sm:max-w-none md:data-[side=right]:max-w-[50vw] flex-col gap-0 overflow-y-auto p-0"
      >
        <SheetHeader className="border-b px-6 py-5">
          <div className="flex items-center gap-2">
            {post.status === "published" ? (
              <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20">
                Published
              </Badge>
            ) : post.status === "archived" ? (
              <Badge variant="outline">Archived</Badge>
            ) : (
              <Badge variant="outline" className="text-amber-500">
                Draft
              </Badge>
            )}
            {post.isFeatured && (
              <Badge variant="secondary" className="gap-1">
                <Star className="size-3 fill-amber-400 text-amber-400" /> Featured
              </Badge>
            )}
          </div>
          <SheetTitle className="text-xl font-bold">{post.title}</SheetTitle>
          <SheetDescription className="font-mono text-xs">
            /posts/{post.slug}
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-6 p-6">
          {/* Cover & Hero preview */}
          {post.coverImage && (
            <div className="relative overflow-hidden rounded-lg border aspect-video max-h-56 bg-muted">
              <img
                src={post.coverImage}
                alt={post.coverImageAlt || post.title}
                className="h-full w-full object-cover"
              />
            </div>
          )}

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 rounded-lg border p-4 bg-muted/10">
            <Field label="Author" value={post.authorName || "Staff Writer"} />
            <Field
              label="Reading Time"
              value={post.readingTime ? `${post.readingTime} min read` : "5 min read"}
            />
            <Field
              label="Published Date"
              value={
                post.publishedAt
                  ? new Date(post.publishedAt).toLocaleDateString()
                  : "Unpublished"
              }
            />
          </div>

          {/* Summary */}
          <div className="rounded-lg border bg-muted/20 p-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
              Summary / Abstract
            </h4>
            <p className="text-sm leading-relaxed">{post.summary}</p>
          </div>

          {/* Detailed Content */}
          <div className="space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Article Body
            </h4>
            <div
              className="prose prose-sm dark:prose-invert max-w-none rounded-lg border p-4 bg-background"
              dangerouslySetInnerHTML={{ __html: post.description }}
            />
          </div>

          {/* Hero Section */}
          {post.heroTitle && (
            <div className="space-y-2 rounded-lg border p-4 bg-muted/20">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Hero Header
              </h4>
              <p className="text-sm font-bold">{post.heroTitle}</p>
              {post.heroSubtitle && (
                <p className="text-xs text-muted-foreground">{post.heroSubtitle}</p>
              )}
            </div>
          )}

          {/* Gallery */}
          {post.gallery && post.gallery.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Illustrations & Photos ({post.gallery.length})
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {post.gallery.map((item, idx) => (
                  <div key={idx} className="relative overflow-hidden rounded-md border aspect-video bg-muted group">
                    <img
                      src={item.mediaUrl}
                      alt={item.altText || item.caption || `Image ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                    {item.caption && (
                      <div className="absolute inset-x-0 bottom-0 bg-black/60 p-1 text-[10px] text-white truncate">
                        {item.caption}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Useful Links */}
          {post.usefulLinks && post.usefulLinks.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                References & Citations ({post.usefulLinks.length})
              </h4>
              <div className="space-y-1.5">
                {post.usefulLinks.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-md border p-2 text-xs hover:bg-muted/50 transition-colors"
                  >
                    <span className="font-medium text-primary flex items-center gap-1">
                      <Globe className="size-3.5" />
                      {link.label}
                    </span>
                    <ExternalLink className="size-3 text-muted-foreground" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* SEO Metadata */}
          <div className="space-y-2 rounded-lg border p-4 bg-muted/10">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              SEO Information
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Field label="Meta Title" value={post.metaTitle} />
              <Field label="Canonical URL" value={post.canonicalUrl} mono />
              <Field label="Meta Description" value={post.metaDescription} />
              <Field
                label="Keywords"
                value={post.keywords?.join(", ")}
              />
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}

