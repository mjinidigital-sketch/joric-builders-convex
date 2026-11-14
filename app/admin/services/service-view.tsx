"use client"

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Doc } from "@/convex/_generated/dataModel"
import {
  Layers,
  Star,
  Globe,
  HelpCircle,
  Image as ImageIcon,
  ExternalLink,
  Tag,
  DollarSign,
  CheckCircle2,
} from "lucide-react"

type AppService = Doc<"services">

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

export function ServiceViewSheet({
  open,
  onOpenChange,
  service,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  service: AppService | null
}) {
  if (!service) return null

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full md:w-1/2 data-[side=right]:w-full md:data-[side=right]:w-1/2 data-[side=right]:sm:max-w-none md:data-[side=right]:max-w-[50vw] flex-col gap-0 overflow-y-auto p-0"
      >
        <SheetHeader className="border-b px-6 py-5">
          <div className="flex items-center gap-2">
            {service.status === "published" ? (
              <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20">
                Published
              </Badge>
            ) : service.status === "archived" ? (
              <Badge variant="outline">Archived</Badge>
            ) : (
              <Badge variant="outline" className="text-amber-500 border-amber-500/20">
                Draft
              </Badge>
            )}
            {service.isFeatured && (
              <Badge variant="secondary" className="gap-1">
                <Star className="size-3 fill-amber-400 text-amber-400" /> Featured
              </Badge>
            )}
          </div>
          <SheetTitle className="text-xl font-bold">{service.title}</SheetTitle>
          <SheetDescription className="font-mono text-xs">
            /services/{service.slug}
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-6 p-6">
          {/* Cover & Hero preview */}
          {service.coverImage && (
            <div className="relative overflow-hidden rounded-lg border aspect-video max-h-56 bg-muted">
              <img
                src={service.coverImage}
                alt={service.coverImageAlt || service.title}
                className="h-full w-full object-cover"
              />
            </div>
          )}

          {/* Summary */}
          <div className="rounded-lg border bg-muted/20 p-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
              Summary
            </h4>
            <p className="text-sm leading-relaxed">{service.summary}</p>
          </div>

          {/* Pricing & CTA */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 rounded-lg border p-4 bg-muted/10">
            <Field
              label="Starting Price"
              value={
                service.startingPrice
                  ? `${service.currency || "$"} ${service.startingPrice.toLocaleString()}`
                  : null
              }
            />
            <Field label="Pricing Note" value={service.pricingNote} />
            <Field label="CTA Button" value={service.ctaText} />
            <Field label="CTA Link" value={service.ctaUrl} mono />
          </div>

          {/* Detailed Content */}
          <div className="space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Detailed Description
            </h4>
            <div
              className="prose prose-sm dark:prose-invert max-w-none rounded-lg border p-4 bg-background"
              dangerouslySetInnerHTML={{ __html: service.description }}
            />
          </div>

          {/* Features */}
          {service.features && service.features.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Key Features ({service.features.length})
              </h4>
              <div className="grid gap-2 sm:grid-cols-2">
                {service.features.map((feat, idx) => (
                  <div key={idx} className="rounded-md border p-3 bg-muted/20 space-y-1">
                    <p className="text-xs font-semibold flex items-center gap-1.5">
                      <CheckCircle2 className="size-3.5 text-primary" />
                      {feat.title}
                    </p>
                    {feat.description && (
                      <p className="text-xs text-muted-foreground pl-5">
                        {feat.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Hero Section */}
          {service.heroTitle && (
            <div className="space-y-2 rounded-lg border p-4 bg-muted/20">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Hero Section
              </h4>
              <p className="text-sm font-bold">{service.heroTitle}</p>
              {service.heroSubtitle && (
                <p className="text-xs text-muted-foreground">{service.heroSubtitle}</p>
              )}
              {service.heroDescription && (
                <p className="text-xs">{service.heroDescription}</p>
              )}
            </div>
          )}

          {/* Gallery */}
          {service.gallery && service.gallery.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Gallery ({service.gallery.length})
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {service.gallery.map((item, idx) => (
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
          {service.faqs && service.faqs.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Frequently Asked Questions ({service.faqs.length})
              </h4>
              <div className="space-y-2">
                {service.faqs.map((faq, idx) => (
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
          {service.usefulLinks && service.usefulLinks.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Useful Links ({service.usefulLinks.length})
              </h4>
              <div className="space-y-1.5">
                {service.usefulLinks.map((link, idx) => (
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
              <Field label="Meta Title" value={service.metaTitle} />
              <Field label="Canonical URL" value={service.canonicalUrl} mono />
              <Field label="Meta Description" value={service.metaDescription} />
              <Field
                label="Keywords"
                value={service.keywords?.join(", ")}
              />
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}

