"use client"

import { useRef, useState, type ReactNode } from "react"
import { LoaderCircle, Printer } from "lucide-react"
import { cn } from "cn"
import { toast } from "sonner"

import { exportElementToPdf, type PdfChromeOptions } from "./pdf-export"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Doc } from "@/convex/_generated/dataModel"

export type Client = Doc<"clients">

export function fmtMoney(amount: number, currency?: string | null) {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: currency ?? "KES",
  }).format(amount)
}

export function fmtDate(ts?: number | null) {
  if (!ts) return "—"
  return new Date(ts).toLocaleDateString("en-KE", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

const statusColors: Record<string, string> = {
  draft: "bg-muted text-muted-foreground",
  sent: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  accepted: "bg-green-500/10 text-green-600 dark:text-green-400",
  declined: "bg-red-500/10 text-red-600 dark:text-red-400",
  expired: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
  converted: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  pending: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400",
  confirmed: "bg-green-500/10 text-green-600 dark:text-green-400",
  failed: "bg-red-500/10 text-red-600 dark:text-red-400",
  reversed: "bg-muted text-muted-foreground",
  paid: "bg-green-500/10 text-green-600 dark:text-green-400",
  partial: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  overdue: "bg-red-500/10 text-red-600 dark:text-red-400",
  cancelled: "bg-muted text-muted-foreground",
  refunded: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
  void: "bg-muted text-muted-foreground",
  active: "bg-green-500/10 text-green-600 dark:text-green-400",
  inactive: "bg-muted text-muted-foreground",
  prospect: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  vip: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  in_review: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  under_review: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  approved: "bg-green-500/10 text-green-600 dark:text-green-400",
  rejected: "bg-red-500/10 text-red-600 dark:text-red-400",
  superseded: "bg-muted text-muted-foreground",
  archived: "bg-muted text-muted-foreground",
  signed: "bg-green-500/10 text-green-600 dark:text-green-400",
  completed: "bg-green-500/10 text-green-600 dark:text-green-400",
  terminated: "bg-red-500/10 text-red-600 dark:text-red-400",
}

export function StatusBadge({ status }: { status: string }) {
  return (
    <Badge
      variant="secondary"
      className={`capitalize ${statusColors[status] ?? "bg-muted text-muted-foreground"}`}
    >
      {status.replace(/_/g, " ")}
    </Badge>
  )
}

export function ClientSelect({
  value,
  onChange,
  clients,
  placeholder = "Select client",
  allowNone = false,
}: {
  value: string
  onChange: (value: string) => void
  clients: Client[] | undefined
  placeholder?: string
  allowNone?: boolean
}) {
  return (
    <Select
      value={value}
      onValueChange={(v) => onChange(typeof v === "string" ? v : "")}
    >
      <SelectTrigger className="w-full">
        <SelectValue placeholder={placeholder}>
          {(value: string | null) => {
            if (!value) return placeholder
            const client = (clients ?? []).find((c) => c._id === value)
            if (!client) return value
            return (
              <>
                {client.companyName ?? client.name}
                {client.email ? ` — ${client.email}` : ""}
              </>
            )
          }}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {allowNone && <SelectItem value="">None</SelectItem>}
        {(clients ?? []).map((client) => (
          <SelectItem key={client._id} value={client._id}>
            {client.companyName ?? client.name}
            {client.email ? ` — ${client.email}` : ""}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

// Right-side sheet that renders a document preview.
// "Download PDF" exports the preview element to a real PDF file.
export function DocPreviewSheet({
  open,
  onOpenChange,
  title,
  docNumber,
  contentClassName,
  pdfFileName,
  pdfChrome,
  children,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  docNumber?: string
  contentClassName?: string
  pdfFileName?: string
  pdfChrome?: PdfChromeOptions
  children: ReactNode
}) {
  const previewRef = useRef<HTMLDivElement>(null)
  const [generating, setGenerating] = useState(false)

  const handleDownload = async () => {
    if (!previewRef.current) return
    const toastId = `pdf-${title}`
    setGenerating(true)
    toast.loading(`Generating ${title} PDF...`, { id: toastId })
    try {
      await exportElementToPdf(
        previewRef.current,
        pdfFileName ?? `${title.toLowerCase().replace(/\s+/g, "-")}.pdf`,
        pdfChrome
      )
      toast.success(`${title} PDF downloaded`, { id: toastId })
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "PDF generation failed",
        { id: toastId }
      )
    } finally {
      setGenerating(false)
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 overflow-y-auto p-0 data-[side=right]:w-[90vw] data-[side=right]:sm:max-w-none"
      >
        <SheetHeader className="border-b px-6 py-5">
          <SheetTitle className="text-lg font-semibold">{title}</SheetTitle>
          <SheetDescription>
            {docNumber ? `${docNumber} — preview and download.` : "Preview."}
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto bg-muted/30 px-6 py-6">
          <div
            ref={previewRef}
            className={cn(
              "mx-auto max-w-xl rounded-lg border bg-background p-8 shadow-sm print:border-0 print:shadow-none",
              contentClassName
            )}
          >
            {children}
          </div>
        </div>

        <SheetFooter className="border-t px-6 py-4 sm:flex-row">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => onOpenChange(false)}
          >
            Close
          </Button>
          <Button className="flex-1" onClick={handleDownload} disabled={generating}>
            {generating ? (
              <LoaderCircle className="mr-2 size-4 animate-spin" />
            ) : (
              <Printer className="mr-2 size-4" />
            )}
            {generating ? "Generating…" : "Download PDF"}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

// Small labelled row used inside previews
export function PreviewField({
  label,
  value,
}: {
  label: string
  value?: ReactNode
}) {
  return (
    <div>
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="text-sm">{value || "—"}</p>
    </div>
  )
}
