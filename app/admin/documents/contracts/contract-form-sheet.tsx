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
  type Contract,
} from "./types"

type ContractFormState = {
  clientId: string
  type: string
  title: string
  status: string
  contractDate: string
  startDate: string
  endDate: string
  contractValue: string
  currency: string
  scope: string
  paymentSchedule: string
  warrantyPeriod: string
  termsAndConditions: string
  notes: string
}

const emptyForm: ContractFormState = {
  clientId: "",
  type: "construction",
  title: "",
  status: "draft",
  contractDate: "",
  startDate: "",
  endDate: "",
  contractValue: "",
  currency: "KES",
  scope: "",
  paymentSchedule: "",
  warrantyPeriod: "",
  termsAndConditions: "",
  notes: "",
}

function toFormState(c: Contract | null): ContractFormState {
  if (!c) return emptyForm
  const d = (ts?: number) =>
    ts ? new Date(ts).toISOString().slice(0, 10) : ""
  return {
    clientId: c.clientId,
    type: c.type,
    title: c.title,
    status: c.status,
    contractDate: d(c.contractDate),
    startDate: d(c.startDate),
    endDate: d(c.endDate),
    contractValue: c.contractValue?.toString() ?? "",
    currency: c.currency ?? "KES",
    scope: c.scope ?? "",
    paymentSchedule: c.paymentSchedule ?? "",
    warrantyPeriod: c.warrantyPeriod ?? "",
    termsAndConditions: c.termsAndConditions ?? "",
    notes: c.notes ?? "",
  }
}

export function ContractFormSheet({
  open,
  onOpenChange,
  editing,
  clients,
  onSubmit,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  editing: Contract | null
  clients: Doc<"clients">[] | undefined
  onSubmit: (data: Record<string, unknown>) => Promise<void>
}) {
  const [form, setForm] = useState<ContractFormState>(() => toFormState(editing))
  const [submitting, setSubmitting] = useState(false)

  const set = <K extends keyof ContractFormState>(
    key: K,
    value: ContractFormState[K]
  ) => setForm((f) => ({ ...f, [key]: value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.clientId) return toast.error("Select a client")
    if (!form.title.trim()) return toast.error("Title is required")
    setSubmitting(true)
    try {
      await onSubmit({
        clientId: form.clientId as Id<"clients">,
        type: form.type as Contract["type"],
        title: form.title.trim(),
        status: form.status as Contract["status"],
        ...(form.contractDate
          ? { contractDate: new Date(form.contractDate).getTime() }
          : {}),
        ...(form.startDate
          ? { startDate: new Date(form.startDate).getTime() }
          : {}),
        ...(form.endDate
          ? { endDate: new Date(form.endDate).getTime() }
          : {}),
        ...(form.contractValue
          ? { contractValue: Number(form.contractValue) }
          : {}),
        currency: form.currency,
        scope: form.scope || undefined,
        paymentSchedule: form.paymentSchedule || undefined,
        warrantyPeriod: form.warrantyPeriod || undefined,
        termsAndConditions: form.termsAndConditions || undefined,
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
            {editing ? `Edit ${editing.contractNumber}` : "New contract"}
          </SheetTitle>
          <SheetDescription>
            Contract number is generated automatically.
          </SheetDescription>
        </SheetHeader>
        <form
          onSubmit={handleSubmit}
          className="flex flex-1 flex-col gap-5 px-6 py-6"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label>Client</Label>
              <ClientSelect
                value={form.clientId}
                onChange={(v) => set("clientId", v)}
                clients={clients as Client[] | undefined}
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="c-title">Title</Label>
              <Input
                id="c-title"
                value={form.title}
                onChange={(e) => set("title", e.target.value)}
                placeholder="e.g. Construction of family home — Kilifi"
              />
            </div>
            <div className="space-y-2">
              <Label>Type</Label>
              <Select value={form.type} onValueChange={(v) => set("type", String(v))}>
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
              <Label>Contract date</Label>
              <Input
                type="date"
                value={form.contractDate}
                onChange={(e) => set("contractDate", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Contract value</Label>
              <Input
                type="number"
                min={0}
                value={form.contractValue}
                onChange={(e) => set("contractValue", e.target.value)}
                placeholder="0.00"
              />
            </div>
            <div className="space-y-2">
              <Label>Start date</Label>
              <Input
                type="date"
                value={form.startDate}
                onChange={(e) => set("startDate", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>End date</Label>
              <Input
                type="date"
                value={form.endDate}
                onChange={(e) => set("endDate", e.target.value)}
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
              <Label>Warranty period</Label>
              <Input
                value={form.warrantyPeriod}
                onChange={(e) => set("warrantyPeriod", e.target.value)}
                placeholder="e.g. 12 months"
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="c-scope">Scope of works</Label>
              <Textarea
                id="c-scope"
                rows={3}
                value={form.scope}
                onChange={(e) => set("scope", e.target.value)}
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="c-payment">Payment schedule</Label>
              <Textarea
                id="c-payment"
                rows={2}
                value={form.paymentSchedule}
                onChange={(e) => set("paymentSchedule", e.target.value)}
                placeholder="e.g. 30% deposit, 40% on slab, 30% on completion"
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="c-terms">Terms & conditions</Label>
              <Textarea
                id="c-terms"
                rows={3}
                value={form.termsAndConditions}
                onChange={(e) => set("termsAndConditions", e.target.value)}
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="c-notes">Notes</Label>
              <Textarea
                id="c-notes"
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
              {editing ? "Save changes" : "Create contract"}
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  )
}
