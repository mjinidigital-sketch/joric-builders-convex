"use client"

import { useState } from "react"
import { Plus, Trash2 } from "lucide-react"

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
import { ClientSelect, fmtMoney, type Client } from "./_shared"

export type LineItem = {
  description: string
  quantity: number
  unit?: string
  unitPrice: number
  taxRate?: number
  amount: number
}

const emptyItem: LineItem = {
  description: "",
  quantity: 1,
  unit: "pcs",
  unitPrice: 0,
  taxRate: 0,
  amount: 0,
}

export function FinancialDocForm({
  clients,
  initial,
  statusOptions,
  dateLabel,
  primaryDateField,
  secondDateLabel,
  secondDateField,
  onSubmit,
  submitting,
  submitLabel,
}: {
  clients: Client[] | undefined
  initial?: {
    clientId?: string
    subject?: string
    status?: string
    dateValue?: number
    secondDateValue?: number
    currency?: string
    introText?: string
    notes?: string
    terms?: string
    lineItems?: LineItem[]
  }
  statusOptions: { value: string; label: string }[]
  dateLabel: string
  primaryDateField: "quoteDate" | "invoiceDate"
  secondDateLabel?: string
  secondDateField?: "validUntil" | "dueDate"
  onSubmit: (data: Record<string, unknown>) => void
  submitting: boolean
  submitLabel: string
}) {
  const [clientId, setClientId] = useState(initial?.clientId ?? "")
  const [subject, setSubject] = useState(initial?.subject ?? "")
  const [status, setStatus] = useState(initial?.status ?? "draft")
  const [dateValue, setDateValue] = useState(
    initial?.dateValue ? new Date(initial.dateValue).toISOString().slice(0, 10) : ""
  )
  const [secondDate, setSecondDate] = useState(
    initial?.secondDateValue
      ? new Date(initial.secondDateValue).toISOString().slice(0, 10)
      : ""
  )
  const [currency, setCurrency] = useState(initial?.currency ?? "KES")
  const [introText, setIntroText] = useState(initial?.introText ?? "")
  const [notes, setNotes] = useState(initial?.notes ?? "")
  const [terms, setTerms] = useState(initial?.terms ?? "")
  const [items, setItems] = useState<LineItem[]>(
    initial?.lineItems?.length
      ? initial.lineItems.map((i) => ({ ...i }))
      : [{ ...emptyItem }]
  )
  const [error, setError] = useState<string | null>(null)

  const updateItem = (index: number, patch: Partial<LineItem>) => {
    setItems((prev) =>
      prev.map((item, i) => {
        if (i !== index) return item
        const next = { ...item, ...patch }
        next.amount = next.quantity * next.unitPrice
        return next
      })
    )
  }

  const totals = items.reduce(
    (acc, item) => {
      acc.subtotal += item.amount
      acc.tax += (item.amount * (item.taxRate ?? 0)) / 100
      return acc
    },
    { subtotal: 0, tax: 0 }
  )
  const total = totals.subtotal + totals.tax

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!clientId) return setError("Please select a client")
    if (!subject.trim()) return setError("Subject is required")
    const validItems = items.filter((i) => i.description.trim())
    if (validItems.length === 0) return setError("Add at least one line item")

    onSubmit({
      clientId,
      subject: subject.trim(),
      status,
      ...((dateValue ? { [primaryDateField]: new Date(dateValue).getTime() } : {})),
      ...(secondDateField && secondDate
        ? { [secondDateField]: new Date(secondDate).getTime() }
        : {}),
      currency,
      introText: introText || undefined,
      notes: notes || undefined,
      termsAndConditions: terms || undefined,
      lineItems: validItems.map((item, i) => ({
        description: item.description.trim(),
        quantity: item.quantity,
        unit: item.unit || undefined,
        unitPrice: item.unitPrice,
        taxRate: item.taxRate || undefined,
        amount: item.amount,
        sortOrder: i,
      })),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-5 px-6 py-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2 sm:col-span-2">
          <Label>Client</Label>
          <ClientSelect value={clientId} onChange={setClientId} clients={clients} />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="fd-subject">Subject</Label>
          <Input
            id="fd-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g. Supply and installation of roofing sheets"
          />
        </div>
        <div className="space-y-2">
          <Label>Status</Label>
          <Select value={status} onValueChange={(v) => setStatus(String(v))}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Currency</Label>
          <Select value={currency} onValueChange={(v) => setCurrency(String(v))}>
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
          <Label>{dateLabel}</Label>
          <Input
            type="date"
            value={dateValue}
            onChange={(e) => setDateValue(e.target.value)}
          />
        </div>
        {secondDateField && secondDateLabel && (
          <div className="space-y-2">
            <Label>{secondDateLabel}</Label>
            <Input
              type="date"
              value={secondDate}
              onChange={(e) => setSecondDate(e.target.value)}
            />
          </div>
        )}
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="fd-intro">Intro text</Label>
          <Textarea
            id="fd-intro"
            rows={2}
            value={introText}
            onChange={(e) => setIntroText(e.target.value)}
          />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="fd-terms">Terms & conditions</Label>
          <Textarea
            id="fd-terms"
            rows={2}
            value={terms}
            onChange={(e) => setTerms(e.target.value)}
          />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="fd-notes">Notes</Label>
          <Textarea
            id="fd-notes"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>
      </div>

      {/* Line items */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Line items</Label>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setItems((p) => [...p, { ...emptyItem }])}
          >
            <Plus className="mr-1 size-4" /> Add item
          </Button>
        </div>
        <div className="space-y-2">
          {items.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-[1fr_70px_70px_90px_70px_100px_32px] items-end gap-2"
            >
              <div className="space-y-1">
                <span className="text-[11px] text-muted-foreground">Description</span>
                <Input
                  value={item.description}
                  onChange={(e) => updateItem(index, { description: e.target.value })}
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
                    updateItem(index, { quantity: Number(e.target.value) })
                  }
                />
              </div>
              <div className="space-y-1">
                <span className="text-[11px] text-muted-foreground">Unit</span>
                <Input
                  value={item.unit ?? ""}
                  onChange={(e) => updateItem(index, { unit: e.target.value })}
                  placeholder="pcs"
                />
              </div>
              <div className="space-y-1">
                <span className="text-[11px] text-muted-foreground">Unit price</span>
                <Input
                  type="number"
                  min={0}
                  value={item.unitPrice}
                  onChange={(e) =>
                    updateItem(index, { unitPrice: Number(e.target.value) })
                  }
                />
              </div>
              <div className="space-y-1">
                <span className="text-[11px] text-muted-foreground">Tax %</span>
                <Input
                  type="number"
                  min={0}
                  value={item.taxRate ?? 0}
                  onChange={(e) =>
                    updateItem(index, { taxRate: Number(e.target.value) })
                  }
                />
              </div>
              <div className="space-y-1">
                <span className="text-[11px] text-muted-foreground">Amount</span>
                <Input value={fmtMoney(item.amount, currency)} disabled />
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-9"
                onClick={() => setItems((p) => p.filter((_, i) => i !== index))}
                disabled={items.length === 1}
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          ))}
        </div>
        <div className="flex justify-end gap-6 text-sm">
          <span className="text-muted-foreground">
            Subtotal: {fmtMoney(totals.subtotal, currency)}
          </span>
          <span className="text-muted-foreground">
            Tax: {fmtMoney(totals.tax, currency)}
          </span>
          <span className="font-semibold">Total: {fmtMoney(total, currency)}</span>
        </div>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <div className="sticky bottom-0 -mx-6 mt-auto flex gap-2 border-t bg-background px-6 py-4">
        <Button type="submit" className="flex-1" disabled={submitting}>
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}
