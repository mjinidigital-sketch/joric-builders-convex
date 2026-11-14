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
import {
  statusOptions,
  typeOptions,
  type Design,
} from "./types"

type FormState = {
  title: string
  designType: string
  status: string
  description: string
  phase: string
  version: string
  scale: string
  clientId: string
  notes: string
}

const emptyForm = (): FormState => ({
  title: "",
  designType: "concept",
  status: "draft",
  description: "",
  phase: "",
  version: "",
  scale: "",
  clientId: "",
  notes: "",
})

function toFormState(d: Design | null): FormState {
  if (!d) return emptyForm()
  return {
    title: d.title,
    designType: d.designType,
    status: d.status,
    description: d.description ?? "",
    phase: d.phase ?? "",
    version: d.version ?? "",
    scale: d.scale ?? "",
    clientId: d.clientId ?? "",
    notes: d.notes ?? "",
  }
}

export function DesignFormSheet({
  open,
  onOpenChange,
  editing,
  clients,
  onSubmit,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  editing: Design | null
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
        designType: form.designType as Design["designType"],
        status: form.status as Design["status"],
        description: form.description || undefined,
        phase: form.phase || undefined,
        version: form.version || undefined,
        scale: form.scale || undefined,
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
            {editing ? `Edit ${editing.designNumber}` : "New design"}
          </SheetTitle>
          <SheetDescription>
            Design number is generated automatically.
          </SheetDescription>
        </SheetHeader>
        <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-5 px-6 py-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="d-title">Title</Label>
              <Input
                id="d-title"
                value={form.title}
                onChange={(e) => set("title", e.target.value)}
                placeholder="e.g. Riverside residence — concept design"
              />
            </div>
            <div className="space-y-2">
              <Label>Design type</Label>
              <Select value={form.designType} onValueChange={(v) => set("designType", String(v))}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {typeOptions.map((o) => (
                    <SelectItem key={o.value} value={o.value}>
                      {o.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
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
              <Label>Phase</Label>
              <Input
                value={form.phase}
                onChange={(e) => set("phase", e.target.value)}
                placeholder="e.g. DD, CD"
              />
            </div>
            <div className="space-y-2">
              <Label>Version</Label>
              <Input
                value={form.version}
                onChange={(e) => set("version", e.target.value)}
                placeholder="e.g. v1.2"
              />
            </div>
            <div className="space-y-2">
              <Label>Scale</Label>
              <Input
                value={form.scale}
                onChange={(e) => set("scale", e.target.value)}
                placeholder="e.g. 1:100"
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
              <Label htmlFor="d-desc">Description</Label>
              <Textarea
                id="d-desc"
                rows={3}
                value={form.description}
                onChange={(e) => set("description", e.target.value)}
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="d-notes">Notes</Label>
              <Textarea
                id="d-notes"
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
              {editing ? "Save changes" : "Create design"}
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  )
}
