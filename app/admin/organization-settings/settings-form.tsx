"use client"

import { useRef, useState, type ReactNode } from "react"
import { useMutation, useConvex } from "convex/react"
import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { toast } from "sonner"
import {
  Building2,
  FileText,
  Globe,
  Share2,
  LoaderCircle,
  Upload,
} from "lucide-react"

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
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { SettingsFormState } from "./types"

function Field({
  label,
  htmlFor,
  children,
  hint,
  className,
}: {
  label: string
  htmlFor?: string
  children: ReactNode
  hint?: string
  className?: string
}) {
  return (
    <div className={className ?? "space-y-2"}>
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  )
}

function ImageUrlField({
  label,
  htmlFor,
  value,
  onChange,
  placeholder,
  hint,
  previewClassName = "h-14 w-auto max-w-40",
  className,
}: {
  label: string
  htmlFor: string
  value: string
  onChange: (url: string) => void
  placeholder?: string
  hint?: string
  previewClassName?: string
  className?: string
}) {
  const generateUploadUrl = useMutation(api.siteSettings.generateUploadUrl)
  const convex = useConvex()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)

  const handleFile = async (file: File | undefined) => {
    if (!file) return
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file")
      return
    }
    setUploading(true)
    try {
      const uploadUrl = await generateUploadUrl()
      const res = await fetch(uploadUrl, {
        method: "POST",
        headers: { "Content-Type": file.type },
        body: file,
      })
      if (!res.ok) throw new Error("Upload failed")
      const { storageId } = (await res.json()) as {
        storageId: Id<"_storage">
      }
      const url = await convex.query(api.siteSettings.fileUrl, { storageId })
      if (!url) throw new Error("Could not resolve uploaded file URL")
      onChange(url)
      toast.success("Image uploaded")
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to upload image"
      )
    } finally {
      setUploading(false)
      if (fileInputRef.current) fileInputRef.current.value = ""
    }
  }

  return (
    <div className={className ? `space-y-2 ${className}` : "space-y-2"}>
      <Label htmlFor={htmlFor}>{label}</Label>
      <div className="flex gap-2">
        <Input
          id={htmlFor}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
        <Button
          type="button"
          variant="outline"
          className="shrink-0"
          disabled={uploading}
          onClick={() => fileInputRef.current?.click()}
        >
          {uploading ? (
            <LoaderCircle className="size-4 animate-spin" />
          ) : (
            <Upload className="size-4" />
          )}
          <span className="ml-1.5 hidden sm:inline">Upload</span>
        </Button>
      </div>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      {value && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={value}
          alt={`${label} preview`}
          className={`rounded border bg-white object-contain p-1 ${previewClassName}`}
        />
      )}
    </div>
  )
}

export function SettingsForm({
  form,
  set,
}: {
  form: SettingsFormState
  set: <K extends keyof SettingsFormState>(
    key: K,
    value: SettingsFormState[K]
  ) => void
}) {
  return (
    <Tabs defaultValue="company" className="space-y-4">
      <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4">
        <TabsTrigger value="company">
          <Building2 className="mr-1.5 size-4" />
          Company
        </TabsTrigger>
        <TabsTrigger value="contact">
          <Share2 className="mr-1.5 size-4" />
          Contact &amp; Social
        </TabsTrigger>
        <TabsTrigger value="documents">
          <FileText className="mr-1.5 size-4" />
          Business &amp; Docs
        </TabsTrigger>
        <TabsTrigger value="seo">
          <Globe className="mr-1.5 size-4" />
          SEO &amp; Analytics
        </TabsTrigger>
      </TabsList>

      {/* ── COMPANY & BRANDING ─────────────────────────── */}
      <TabsContent value="company" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Company identity</CardTitle>
          
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2 ">
            <Field label="Site / company name" htmlFor="siteName" className="sm:col-span-2 mb-2 ">
              <Input
                id="siteName"
                value={form.siteName}
                onChange={(e) => set("siteName", e.target.value)}
                placeholder="Joric Builders"
                className="mt-3"
              />
            </Field>
            <Field label="Tagline" htmlFor="siteTagline" className="sm:col-span-2">
              <Input
                id="siteTagline"
                value={form.siteTagline}
                onChange={(e) => set("siteTagline", e.target.value)}
                placeholder="Engineered Excellence in Construction"
                 className="mt-3"
              />
            </Field>
            <Field
              label="Description"
              htmlFor="siteDescription"
              className="sm:col-span-2"
            >
              <Textarea
                id="siteDescription"
                rows={3}
                value={form.siteDescription}
                onChange={(e) => set("siteDescription", e.target.value)}
                placeholder="Short description of the business…"
                 className="mt-3"
              />
            </Field>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Brand assets</CardTitle>
            <CardDescription>
              Logo and favicon URLs used on the website and document headers.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <ImageUrlField
              label="Logo URL"
              htmlFor="logoUrl"
              value={form.logoUrl}
              onChange={(v) => set("logoUrl", v)}
              placeholder="/logo.png"
              hint="Used on the website header and document previews."
            />
            <ImageUrlField
              label="Favicon URL"
              htmlFor="faviconUrl"
              value={form.faviconUrl}
              onChange={(v) => set("faviconUrl", v)}
              placeholder="/favicon.ico"
              previewClassName="size-14"
            />
          </CardContent>
        </Card>
      </TabsContent>

      {/* ── CONTACT & SOCIAL ───────────────────────────── */}
      <TabsContent value="contact" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Contact details</CardTitle>
            <CardDescription>
              Shown in document headers, footers and the contact page.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <Field label="Email" htmlFor="email">
              <Input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
                placeholder="info@joricbuilders.com"
                 className="mt-3"
              />
            </Field>
            <Field label="Phone" htmlFor="phone">
              <Input
                id="phone"
                value={form.phone}
                onChange={(e) => set("phone", e.target.value)}
                placeholder="+254 700 000 000"
                 className="mt-3"
              />
            </Field>
            <Field label="WhatsApp" htmlFor="whatsapp">
              <Input
                id="whatsapp"
                value={form.whatsapp}
                onChange={(e) => set("whatsapp", e.target.value)}
                placeholder="+254 700 000 000"
                 className="mt-3"
              />
            </Field>
            <Field label="Physical address" htmlFor="address" className="sm:col-span-2">
              <Input
                id="address"
                value={form.address}
                onChange={(e) => set("address", e.target.value)}
                placeholder="Joric Tower, Suite 400, Nairobi, Kenya"
                 className="mt-3"
              />
            </Field>
            <Field
              label="Map embed URL"
              htmlFor="mapEmbedUrl"
              className="sm:col-span-2"
              hint="Google Maps embed iframe src for the contact page."
            >
              <Input
                id="mapEmbedUrl"
                value={form.mapEmbedUrl}
                onChange={(e) => set("mapEmbedUrl", e.target.value)}
                placeholder="https://www.google.com/maps/embed?…"
                 className="mt-3"
              />
            </Field>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Social profiles</CardTitle>
            <CardDescription>
              Full profile URLs shown in the site footer and contact sections.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            {(
              [
                ["facebook", "Facebook"],
                ["instagram", "Instagram"],
                ["twitter", "X / Twitter"],
                ["linkedin", "LinkedIn"],
                ["youtube", "YouTube"],
                ["tiktok", "TikTok"],
              ] as const
            ).map(([key, label]) => (
              <Field key={key} label={label} htmlFor={key}>
                <Input
                  id={key}
                  value={form[key]}
                  onChange={(e) => set(key, e.target.value)}
                  placeholder={`https://…/${label.toLowerCase()}`}
                   className="mt-3"
                />
              </Field>
            ))}
          </CardContent>
        </Card>
      </TabsContent>

      {/* ── BUSINESS & DOCUMENTS ───────────────────────── */}
      <TabsContent value="documents" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Business registration</CardTitle>
            <CardDescription>
              Legal identifiers printed on invoices, quotations and contracts.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-3">
            <Field label="Business registration" htmlFor="businessRegistration">
              <Input
                id="businessRegistration"
                value={form.businessRegistration}
                onChange={(e) => set("businessRegistration", e.target.value)}
                placeholder="CPR/2020/98765"
                 className="mt-3"
              />
            </Field>
            <Field label="Tax ID (PIN)" htmlFor="taxId">
              <Input
                id="taxId"
                value={form.taxId}
                onChange={(e) => set("taxId", e.target.value)}
                placeholder="P051234567Z"
                 className="mt-3"
              />
            </Field>
            <Field label="License number" htmlFor="licenseNumber">
              <Input
                id="licenseNumber"
                value={form.licenseNumber}
                onChange={(e) => set("licenseNumber", e.target.value)}
                placeholder="NCA-CLASS-1-BUILDING"
                 className="mt-3"
              />
            </Field>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Document defaults</CardTitle>
            <CardDescription>
              Currency, payment terms, tax and numbering prefixes used when
              generating financial documents.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <Field label="Default currency" htmlFor="defaultCurrency">
              <Select
                value={form.defaultCurrency}
                onValueChange={(v) => set("defaultCurrency", String(v))}
              >
                <SelectTrigger className="w-full" id="defaultCurrency">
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
            </Field>
            <Field label="Default tax rate (%)" htmlFor="defaultTaxRate">
              <Input
                id="defaultTaxRate"
                type="number"
                min={0}
                step="0.01"
                value={form.defaultTaxRate}
                onChange={(e) => set("defaultTaxRate", e.target.value)}
                placeholder="16"
                 className="mt-3"
              />
            </Field>
            <Field
              label="Default payment terms"
              htmlFor="defaultPaymentTerms"
              className="sm:col-span-2"
            >
              <Input
                id="defaultPaymentTerms"
                value={form.defaultPaymentTerms}
                onChange={(e) => set("defaultPaymentTerms", e.target.value)}
                placeholder="Net 30 days from invoice date"
                 className="mt-3"
              />
            </Field>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Numbering prefixes</CardTitle>
            <CardDescription>
              Prefixes used when auto-generating document numbers.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-3">
            {(
              [
                ["invoicePrefix", "Invoice", "INV-"],
                ["quotePrefix", "Quotation", "QUO-"],
                ["receiptPrefix", "Receipt", "RCP-"],
                ["contractPrefix", "Contract", "CON-"],
                ["boqPrefix", "BOQ", "BOQ-"],
              ] as const
            ).map(([key, label, placeholder]) => (
              <Field key={key} label={`${label} prefix`} htmlFor={key}>
                <Input
                  id={key}
                  value={form[key]}
                  onChange={(e) => set(key, e.target.value)}
                  placeholder={placeholder}
                   className="mt-3"
                />
              </Field>
            ))}
          </CardContent>
        </Card>
      </TabsContent>

      {/* ── SEO & ANALYTICS ────────────────────────────── */}
      <TabsContent value="seo" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Default meta tags</CardTitle>
            <CardDescription>
              Fallback title, description, image and keywords for pages without
              their own SEO settings.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <Field label="Meta title" htmlFor="defaultMetaTitle" className="sm:col-span-2">
              <Input
                id="defaultMetaTitle"
                value={form.defaultMetaTitle}
                onChange={(e) => set("defaultMetaTitle", e.target.value)}
                placeholder="Joric Builders — Construction & Design"
                 className="mt-3"
              />
            </Field>
            <Field
              label="Meta description"
              htmlFor="defaultMetaDescription"
              className="sm:col-span-2"
            >
              <Textarea
                id="defaultMetaDescription"
                rows={2}
                value={form.defaultMetaDescription}
                onChange={(e) => set("defaultMetaDescription", e.target.value)}
                placeholder="Premier commercial and residential construction…"
                 className="mt-3"
              />
            </Field>
            <ImageUrlField
              label="Meta image URL"
              htmlFor="defaultMetaImage"
              value={form.defaultMetaImage}
              onChange={(v) => set("defaultMetaImage", v)}
              placeholder="/og-image.png"
              className="sm:col-span-2"
            />
            <Field
              label="Keywords"
              htmlFor="defaultKeywords"
              className="sm:col-span-2"
              hint="Comma-separated, e.g. construction, architecture, Nairobi"
            >
              <Input
                id="defaultKeywords"
                value={form.defaultKeywords}
                onChange={(e) => set("defaultKeywords", e.target.value)}
                placeholder="construction, architecture, building"
                 className="mt-3"
              />
            </Field>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Analytics &amp; verification</CardTitle>
            <CardDescription>
              Tracking and search-console IDs injected site-wide.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <Field label="Google Analytics ID" htmlFor="googleAnalyticsId">
              <Input
                id="googleAnalyticsId"
                value={form.googleAnalyticsId}
                onChange={(e) => set("googleAnalyticsId", e.target.value)}
                placeholder="G-XXXXXXXXXX"
                 className="mt-3"
              />
            </Field>
            <Field label="Google Tag Manager ID" htmlFor="googleTagManagerId">
              <Input
                id="googleTagManagerId"
                value={form.googleTagManagerId}
                onChange={(e) => set("googleTagManagerId", e.target.value)}
                placeholder="GTM-XXXXXXX"
                 className="mt-3"
              />
            </Field>
            <Field
              label="Google site verification"
              htmlFor="googleSiteVerification"
              className="sm:col-span-2"
            >
              <Input
                id="googleSiteVerification"
                value={form.googleSiteVerification}
                onChange={(e) => set("googleSiteVerification", e.target.value)}
                placeholder="verification token"
                 className="mt-3"
              />
            </Field>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
