"use client"

import { useState } from "react"
import { LoaderCircle } from "lucide-react"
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
import { ClientSelect, type Client } from "../_shared"
import type { Doc, Id } from "@/convex/_generated/dataModel"
import { statusOptions, type FloorPlan } from "./types"

type FormState = {
  title: string
  status: string
  floorLevel: string
  floorNumber: string
  totalArea: string
  builtUpArea: string
  scale: string
  version: string
  description: string
  clientId: string
  notes: string
}

const emptyForm = (): FormState => ({
  title: "",
  status: "draft",
  floorLevel: "",
  floorNumber: "",
  totalArea: "",
  builtUpArea: "",
  scale: "",
  version: "",
  description: "",
  clientId: "",
  notes: "",
})

function toFormState(p: FloorPlan | null): FormState {
  if (!p) return emptyForm()
  return {
    title: p.title,
    status: p.status,
    floorLevel: p.floorLevel ?? "",
    floorNumber: p.floorNumber?.toString() ?? "",
    totalArea: p.totalArea?.toString() ?? "",
    builtUpArea: p.builtUpArea?.toString() ?? "",
    scale: p.scale ?? "",
    version: p.version ?? "",
    description: p.description ?? "",
    clientId: p.clientId ?? "",
    notes: p.notes ?? "",
  }
}

export function FloorPlanFormSheet({
  open,
  onOpenChange,
  editing,
  clients,
  onSubmit,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  editing: FloorPlan | null
  clients: Doc<"clients">[] | undefined
  onSubmit: (data: Record<string, unknown>) => Promise<void>
}) {
  const [form, setForm] = useState<FormState>(() => toFormState(editing))
  const [submitting, setSubmitting] = useState(false)

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title.trim()) return toast.error("Title is required")
    setSubmitting(true)
    try {
      await onSubmit({
        title: form.title.trim(),
        status: form.status as FloorPlan["status"],
        floorLevel: form.floorLevel || undefined,
        floorNumber: form.floorNumber ? Number(form.floorNumber) : undefined,
        totalArea: form.totalArea ? Number(form.totalArea) : undefined,
        builtUpArea: form.builtUpArea ? Number(form.builtUpArea) : undefined,
        scale: form.scale || undefined,
        version: form.version || undefined,
        description: form.description || undefined,
        clientId: (form.clientId || undefined) as Id<"clients"> | undefined,
        notes: form.notes || undefined,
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
            {editing ? `Edit ${editing.planNumber}` : "New floor plan"}
          </SheetTitle>
          <SheetDescription>
            Plan number is generated automatically.
          </SheetDescription>
        </SheetHeader>
        <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-5 px-6 py-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="p-title">Title</Label>
              <Input
                id="p-title"
                value={form.title}
                onChange={(e) => set("title", e.target.value)}
                placeholder="e.g. Ground floor layout"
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
              <Label>Floor level</Label>
              <Input
                value={form.floorLevel}
                onChange={(e) => set("floorLevel", e.target.value)}
                placeholder="e.g. Ground Floor"
              />
            </div>
            <div className="space-y-2">
              <Label>Floor number</Label>
              <Input
                type="number"
                value={form.floorNumber}
                onChange={(e) => set("floorNumber", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Total area (m²)</Label>
              <Input
                type="number"
                min={0}
                value={form.totalArea}
                onChange={(e) => set("totalArea", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Built-up area (m²)</Label>
              <Input
                type="number"
                min={0}
                value={form.builtUpArea}
                onChange={(e) => set("builtUpArea", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Scale</Label>
              <Input
                value={form.scale}
                onChange={(e) => set("scale", e.target.value)}
                placeholder="e.g. 1:50"
              />
            </div>
            <div className="space-y-2">
              <Label>Version</Label>
              <Input
                value={form.version}
                onChange={(e) => set("version", e.target.value)}
                placeholder="e.g. v2.0"
              />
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
              <Label htmlFor="p-desc">Description</Label>
              <Textarea
                id="p-desc"
                rows={3}
                value={form.description}
                onChange={(e) => set("description", e.target.value)}
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="p-notes">Notes</Label>
              <Textarea
                id="p-notes"
                rows={2}
                value={form.notes}
                onChange={(e) => set("notes", e.target.value)}
              />
            </div>
          </div>
          <div className="sticky bottom-0 -mx-6 mt-auto border-t bg-background px-6 py-4">
            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting && (
                <LoaderCircle className="mr-2 size-4 animate-spin" />
              )}
              {editing ? "Save changes" : "Create floor plan"}
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  )
}
