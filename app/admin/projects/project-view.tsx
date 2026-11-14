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
  Building,
  Star,
  Globe,
  HelpCircle,
  ExternalLink,
  MapPin,
  Calendar,
  BarChart3,
  DollarSign,
} from "lucide-react"

type AppProject = Doc<"projects">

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

export function ProjectViewSheet({
  open,
  onOpenChange,
  project,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  project: AppProject | null
}) {
  if (!project) return null

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full md:w-1/2 data-[side=right]:w-full md:data-[side=right]:w-1/2 data-[side=right]:sm:max-w-none md:data-[side=right]:max-w-[50vw] flex-col gap-0 overflow-y-auto p-0"
      >
        <SheetHeader className="border-b px-6 py-5">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="capitalize">
              {project.projectStatus.replace("_", " ")}
            </Badge>
            {project.status === "published" ? (
              <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20">
                Published
              </Badge>
            ) : (
              <Badge variant="outline" className="text-amber-500">
                Draft
              </Badge>
            )}
            {project.isFeatured && (
              <Badge variant="secondary" className="gap-1">
                <Star className="size-3 fill-amber-400 text-amber-400" /> Featured
              </Badge>
            )}
          </div>
          <SheetTitle className="text-xl font-bold">{project.title}</SheetTitle>
          <SheetDescription className="font-mono text-xs">
            /projects/{project.slug}
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-6 p-6">
          {/* Cover & Hero preview */}
          {project.coverImage && (
            <div className="relative overflow-hidden rounded-lg border aspect-video max-h-56 bg-muted">
              <img
                src={project.coverImage}
                alt={project.coverImageAlt || project.title}
                className="h-full w-full object-cover"
              />
            </div>
          )}

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 rounded-lg border p-4 bg-muted/10">
            <Field label="Client" value={project.clientName} />
            <Field label="Location" value={project.location} />
            <Field
              label="Project Value"
              value={
                project.projectValue
                  ? `${project.currency || "$"} ${project.projectValue.toLocaleString()}`
                  : null
              }
            />
            <Field label="Duration" value={project.projectDuration} />
          </div>

          {/* Summary */}
          <div className="rounded-lg border bg-muted/20 p-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
              Summary
            </h4>
            <p className="text-sm leading-relaxed">{project.summary}</p>
          </div>

          {/* Key Metrics / Stats */}
          {project.stats && project.stats.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Key Metrics ({project.stats.length})
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {project.stats.map((stat, idx) => (
                  <div key={idx} className="rounded-md border p-3 bg-muted/20 text-center">
                    <p className="text-lg font-bold text-primary">
                      {stat.value} <span className="text-xs font-normal text-muted-foreground">{stat.unit}</span>
                    </p>
                    <p className="text-[11px] text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Detailed Content */}
          <div className="space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Detailed Case Study & Scope
            </h4>
            <div
              className="prose prose-sm dark:prose-invert max-w-none rounded-lg border p-4 bg-background"
              dangerouslySetInnerHTML={{ __html: project.description }}
            />
          </div>

          {/* Gallery */}
          {project.gallery && project.gallery.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Gallery Photos ({project.gallery.length})
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {project.gallery.map((item, idx) => (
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

          {/* FAQs */}
          {project.faqs && project.faqs.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Project FAQs ({project.faqs.length})
              </h4>
              <div className="space-y-2">
                {project.faqs.map((faq, idx) => (
                  <div key={idx} className="rounded-md border p-3 bg-muted/20 space-y-1">
                    <p className="text-xs font-semibold flex items-center gap-1.5">
                      <HelpCircle className="size-3.5 text-primary" />
                      {faq.question}
                    </p>
                    <p className="text-xs text-muted-foreground pl-5 whitespace-pre-wrap">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Useful Links */}
          {project.usefulLinks && project.usefulLinks.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Project Links & Credits ({project.usefulLinks.length})
              </h4>
              <div className="space-y-1.5">
                {project.usefulLinks.map((link, idx) => (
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
              <Field label="Meta Title" value={project.metaTitle} />
              <Field label="Canonical URL" value={project.canonicalUrl} mono />
              <Field label="Meta Description" value={project.metaDescription} />
              <Field
                label="Keywords"
                value={project.keywords?.join(", ")}
              />
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}

