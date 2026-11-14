"use client"

import { useState } from "react"
import { LoaderCircle, Plus, Trash2 } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { ClientSelect, fmtMoney, type Client } from "../_shared"
import type { Doc, Id } from "@/convex/_generated/dataModel"
import {
  statusOptions,
  type Boq,
  type BoqItem,
  type BoqSection,
} from "./types"

const emptyItem = (): BoqItem => ({
  description: "",
  quantity: 1,
  unit: "m²",
  unitRate: 0,
  amount: 0,
})

const emptySection = (): BoqSection => ({
  sectionTitle: "General",
  items: [emptyItem()],
})

type FormState = {
  title: string
  status: string
  description: string
  version: string
  currency: string
  clientId: string
  preamble: string
  notes: string
  sections: BoqSection[]
}

const emptyForm = (): FormState => ({
  title: "",
  status: "draft",
  description: "",
  version: "",
  currency: "KES",
  clientId: "",
  preamble: "",
  notes: "",
  sections: [emptySection()],
})

function toFormState(b: Boq | null): FormState {
  if (!b) return emptyForm()
  return {
    title: b.title,
    status: b.status,
    description: b.description ?? "",
    version: b.version ?? "",
    currency: b.currency ?? "KES",
    clientId: b.clientId ?? "",
    preamble: b.preamble ?? "",
    notes: b.notes ?? "",
    sections: b.sections.map((s) => ({
      sectionTitle: s.sectionTitle,
      sectionCode: s.sectionCode,
      description: s.description,
      items: s.items.map((i) => ({ ...i })),
    })),
  }
}

export function BoqFormSheet({
  open,
  onOpenChange,
  editing,
  clients,
  onSubmit,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  editing: Boq | null
  clients: Doc<"clients">[] | undefined
  onSubmit: (data: Record<string, unknown>) => Promise<void>
}) {
  const [form, setForm] = useState<FormState>(() => toFormState(editing))
  const [submitting, setSubmitting] = useState(false)

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }))

  const updateSection = (si: number, patch: Partial<BoqSection>) =>
    setForm((f) => ({
      ...f,
      sections: f.sections.map((s, i) => (i === si ? { ...s, ...patch } : s)),
    }))

  const updateItem = (si: number, ii: number, patch: Partial<BoqItem>) =>
    setForm((f) => ({
      ...f,
      sections: f.sections.map((s, i) =>
        i === si
          ? {
              ...s,
              items: s.items.map((it, j) => {
                if (j !== ii) return it
                const next = { ...it, ...patch }
                next.amount = next.quantity * next.unitRate
                return next
              }),
            }
          : s
      ),
    }))

  const grandTotal = form.sections.reduce(
    (sum, s) => sum + s.items.reduce((a, i) => a + i.amount, 0),
    0
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title.trim()) return toast.error("Title is required")
    const sections = form.sections
      .map((s) => ({
        ...s,
        items: s.items.filter((i) => i.description.trim()),
      }))
      .filter((s) => s.items.length > 0)
    if (sections.length === 0)
      return toast.error("Add at least one BOQ item")
    setSubmitting(true)
    try {
      await onSubmit({
        title: form.title.trim(),
        status: form.status as Boq["status"],
        description: form.description || undefined,
        version: form.version || undefined,
        currency: form.currency,
        clientId: (form.clientId || undefined) as Id<"clients"> | undefined,
        preamble: form.preamble || undefined,
        notes: form.notes || undefined,
        sections: sections.map((s, si) => ({
          ...s,
          sectionTitle: s.sectionTitle || `Section ${si + 1}`,
          sortOrder: si,
          items: s.items.map((i, ii) => ({
            ...i,
            description: i.description.trim(),
            sortOrder: ii,
          })),
        })),
      })
      onOpenChange(false)
    } catch {
      // error already toasted by parent
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 overflow-y-auto p-0 data-[side=right]:w-1/2 data-[side=right]:sm:max-w-none"
      >
        <SheetHeader className="border-b px-6 py-5">
          <SheetTitle className="text-lg font-semibold">
            {editing ? `Edit ${editing.boqNumber}` : "New BOQ"}
          </SheetTitle>
          <SheetDescription>
            BOQ number is generated automatically.
          </SheetDescription>
        </SheetHeader>
        <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-5 px-6 py-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="b-title">Title</Label>
              <Input
                id="b-title"
                value={form.title}
                onChange={(e) => set("title", e.target.value)}
                placeholder="e.g. Two-bedroom house — structural works"
              />
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <Select value={form.status} onValueChange={(v) => set("status", String(v))}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((o) => (
                    <SelectItem key={o.value} value={o.value}>
                      {o.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Version</Label>
              <Input
                value={form.version}
                onChange={(e) => set("version", e.target.value)}
                placeholder="e.g. v1.0"
              />
            </div>
            <div className="space-y-2">
              <Label>Currency</Label>
              <Select value={form.currency} onValueChange={(v) => set("currency", String(v))}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {["KES", "USD", "EUR", "GBP"].map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Client (optional)</Label>
              <ClientSelect
                value={form.clientId}
                onChange={(v) => set("clientId", v)}
                clients={clients as Client[] | undefined}
                allowNone
                placeholder="None"
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="b-desc">Description</Label>
              <Textarea
                id="b-desc"
                rows={2}
                value={form.description}
                onChange={(e) => set("description", e.target.value)}
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="b-preamble">Preamble</Label>
              <Textarea
                id="b-preamble"
                rows={2}
                value={form.preamble}
                onChange={(e) => set("preamble", e.target.value)}
              />
            </div>
          </div>

          {/* Sections */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Sections &amp; items</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  setForm((f) => ({ ...f, sections: [...f.sections, emptySection()] }))
                }
              >
                <Plus className="mr-1 size-4" /> Add section
              </Button>
            </div>

            {form.sections.map((section, si) => (
              <div key={si} className="space-y-2 rounded-lg border p-3">
                <div className="flex items-center gap-2">
                  <Input
                    value={section.sectionTitle}
                    onChange={(e) =>
                      updateSection(si, { sectionTitle: e.target.value })
                    }
                    placeholder={`Section ${si + 1} title`}
                    className="font-medium"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-8 shrink-0"
                    onClick={() =>
                      setForm((f) => ({
                        ...f,
                        sections: f.sections.filter((_, i) => i !== si),
                      }))
                    }
                    disabled={form.sections.length === 1}
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>

                {section.items.map((item, ii) => (
                  <div
                    key={ii}
                    className="grid grid-cols-[1fr_70px_70px_100px_110px_32px] items-end gap-2"
                  >
                    <div className="space-y-1">
                      <span className="text-[11px] text-muted-foreground">
                        Description
                      </span>
                      <Input
                        value={item.description}
                        onChange={(e) =>
                          updateItem(si, ii, { description: e.target.value })
                        }
                        placeholder="Item description"
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[11px] text-muted-foreground">Qty</span>
                      <Input
                        type="number"
                        min={0}
                        value={item.quantity}
                        onChange={(e) =>
                          updateItem(si, ii, { quantity: Number(e.target.value) })
                        }
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[11px] text-muted-foreground">Unit</span>
                      <Input
                        value={item.unit}
                        onChange={(e) => updateItem(si, ii, { unit: e.target.value })}
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[11px] text-muted-foreground">
                        Unit rate
                      </span>
                      <Input
                        type="number"
                        min={0}
                        value={item.unitRate}
                        onChange={(e) =>
                          updateItem(si, ii, { unitRate: Number(e.target.value) })
                        }
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[11px] text-muted-foreground">Amount</span>
                      <Input
                        value={fmtMoney(item.amount, form.currency)}
                        disabled
                      />
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="size-9"
                      onClick={() =>
                        updateSection(si, {
                          items: section.items.filter((_, j) => j !== ii),
                        })
                      }
                      disabled={section.items.length === 1}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                ))}

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    updateSection(si, { items: [...section.items, emptyItem()] })
                  }
                >
                  <Plus className="mr-1 size-4" /> Add item
                </Button>
              </div>
            ))}
          </div>

          <div className="flex justify-end text-sm">
            <span className="font-semibold">
              Grand total: {fmtMoney(grandTotal, form.currency)}
            </span>
          </div>

          <div className="space-y-2">
            <Label htmlFor="b-notes">Notes</Label>
            <Textarea
              id="b-notes"
              rows={2}
              value={form.notes}
              onChange={(e) => set("notes", e.target.value)}
            />
          </div>

          <div className="sticky bottom-0 -mx-6 mt-auto border-t bg-background px-6 py-4">
            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting && (
                <LoaderCircle className="mr-2 size-4 animate-spin" />
              )}
              {editing ? "Save changes" : "Create BOQ"}
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  )
}
