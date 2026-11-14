"use client"

import { useState } from "react"
import { useMutation, useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import { toast } from "sonner"
import { LoaderCircle, Save } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SettingsForm } from "./settings-form"
import { emptySettingsForm, type SettingsFormState } from "./types"

function toFormState(s: Record<string, unknown> | null | undefined) {
  if (!s) return emptySettingsForm
  const str = (v: unknown) => (typeof v === "string" ? v : "")
  return {
    ...emptySettingsForm,
    siteName: str(s.siteName),
    siteTagline: str(s.siteTagline),
    siteDescription: str(s.siteDescription),
    logoUrl: str(s.logoUrl),
    faviconUrl: str(s.faviconUrl),
    email: str(s.email),
    phone: str(s.phone),
    whatsapp: str(s.whatsapp),
    address: str(s.address),
    mapEmbedUrl: str(s.mapEmbedUrl),
    facebook: str(s.facebook),
    instagram: str(s.instagram),
    twitter: str(s.twitter),
    linkedin: str(s.linkedin),
    youtube: str(s.youtube),
    tiktok: str(s.tiktok),
    businessRegistration: str(s.businessRegistration),
    taxId: str(s.taxId),
    licenseNumber: str(s.licenseNumber),
    defaultCurrency: str(s.defaultCurrency) || "KES",
    defaultPaymentTerms: str(s.defaultPaymentTerms),
    defaultTaxRate:
      typeof s.defaultTaxRate === "number" ? String(s.defaultTaxRate) : "",
    invoicePrefix: str(s.invoicePrefix),
    quotePrefix: str(s.quotePrefix),
    receiptPrefix: str(s.receiptPrefix),
    contractPrefix: str(s.contractPrefix),
    boqPrefix: str(s.boqPrefix),
    defaultMetaTitle: str(s.defaultMetaTitle),
    defaultMetaDescription: str(s.defaultMetaDescription),
    defaultMetaImage: str(s.defaultMetaImage),
    defaultKeywords: Array.isArray(s.defaultKeywords)
      ? (s.defaultKeywords as string[]).join(", ")
      : "",
    googleAnalyticsId: str(s.googleAnalyticsId),
    googleTagManagerId: str(s.googleTagManagerId),
    googleSiteVerification: str(s.googleSiteVerification),
  } satisfies SettingsFormState
}

export default function OrganizationSettingsPage() {
  const settings = useQuery(api.siteSettings.get, {})
  const updateSettings = useMutation(api.siteSettings.update)

  const [edited, setEdited] = useState<SettingsFormState | null>(null)
  const [saving, setSaving] = useState(false)

  const form = edited ?? toFormState(settings as Record<string, unknown>)

  const set = <K extends keyof SettingsFormState>(
    key: K,
    value: SettingsFormState[K]
  ) => setEdited((f) => ({ ...(f ?? form), [key]: value }))

  const opt = (v: string) => {
    const t = v.trim()
    return t === "" ? undefined : t
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const taxRate = form.defaultTaxRate.trim()
      const keywords = form.defaultKeywords
        .split(",")
        .map((k) => k.trim())
        .filter(Boolean)

      await updateSettings({
        key: "global",
        siteName: opt(form.siteName),
        siteTagline: opt(form.siteTagline),
        siteDescription: opt(form.siteDescription),
        logoUrl: opt(form.logoUrl),
        faviconUrl: opt(form.faviconUrl),
        email: opt(form.email),
        phone: opt(form.phone),
        whatsapp: opt(form.whatsapp),
        address: opt(form.address),
        mapEmbedUrl: opt(form.mapEmbedUrl),
        facebook: opt(form.facebook),
        instagram: opt(form.instagram),
        twitter: opt(form.twitter),
        linkedin: opt(form.linkedin),
        youtube: opt(form.youtube),
        tiktok: opt(form.tiktok),
        businessRegistration: opt(form.businessRegistration),
        taxId: opt(form.taxId),
        licenseNumber: opt(form.licenseNumber),
        defaultCurrency: opt(form.defaultCurrency),
        defaultPaymentTerms: opt(form.defaultPaymentTerms),
        defaultTaxRate:
          taxRate === "" ? undefined : Number(taxRate),
        invoicePrefix: opt(form.invoicePrefix),
        quotePrefix: opt(form.quotePrefix),
        receiptPrefix: opt(form.receiptPrefix),
        contractPrefix: opt(form.contractPrefix),
        boqPrefix: opt(form.boqPrefix),
        defaultMetaTitle: opt(form.defaultMetaTitle),
        defaultMetaDescription: opt(form.defaultMetaDescription),
        defaultMetaImage: opt(form.defaultMetaImage),
        defaultKeywords: keywords.length > 0 ? keywords : undefined,
        googleAnalyticsId: opt(form.googleAnalyticsId),
        googleTagManagerId: opt(form.googleTagManagerId),
        googleSiteVerification: opt(form.googleSiteVerification),
      })
      toast.success("Organization settings saved")
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to save settings"
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="w-full mx-auto p-4 md:p-8">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Organization Settings
          </h1>
          <p className="text-sm text-muted-foreground">
            Company profile, contact details, document defaults and SEO used
            across the site.
          </p>
        </div>
      </div>

      {settings === undefined ? (
        <div className="flex h-64 items-center justify-center">
          <LoaderCircle className="size-6 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <form onSubmit={handleSave} className="space-y-4">
          <SettingsForm form={form} set={set} />

          <div className="sticky bottom-0 -mx-4 flex justify-end border-t bg-background/95 px-4 py-3 backdrop-blur md:-mx-8 md:px-8">
            <Button type="submit" disabled={saving} variant="accent">
              {saving ? (
                <LoaderCircle className="mr-2 size-4 animate-spin" />
              ) : (
                <Save className="mr-2 size-4" />
              )}
              Save settings
            </Button>
          </div>
        </form>
      )}
    </div>
  )
}
