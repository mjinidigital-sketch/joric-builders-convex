"use client"

import { useEffect, useState } from "react"
import { useMutation, useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import type { Doc, Id } from "@/convex/_generated/dataModel"
import { toast } from "sonner"
import {
  Plus,
  Trash2,
  Sparkles,
  Building,
  HelpCircle,
  Globe,
  Share2,
  Image as ImageIcon,
  FileText,
  LoaderCircle,
  Wand2,
  Braces,
  AlertTriangle,
  X,
} from "lucide-react"

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RichTextEditor } from "@/components/ui/rich-text-editor"
import { RichText } from "@/components/ui/rich-text"
import { cn } from "@/lib/utils"

type AppProject = Doc<"projects">

type FaqItem = {
  question: string
  answer: string
  sortOrder?: number
}

type GalleryItem = {
  mediaUrl: string
  mediaType: "image" | "video"
  caption?: string
  altText?: string
  sortOrder?: number
}

type UsefulLink = {
  label: string
  url: string
  description?: string
  isExternal?: boolean
  sortOrder?: number
}

type ProjectStat = {
  label: string
  value: string
  unit?: string
  sortOrder?: number
}

interface ProjectFormValues {
  title: string
  slug: string
  summary: string
  description: string
  excerpt: string
  clientName: string
  categoryId?: Id<"categories">
  status: "draft" | "published" | "archived"
  projectStatus: "planning" | "in_progress" | "completed" | "on_hold" | "cancelled"
  isFeatured: boolean
  projectDuration: string
  projectValue: string
  currency: string

  // Location
  location: string
  street: string
  city: string
  state: string
  postalCode: string
  country: string
  areasServed: string

  // Media
  coverImage: string
  coverImageAlt: string

  // Hero
  heroTitle: string
  heroSubtitle: string
  heroDescription: string
  heroMediaType: "image" | "video" | "none"
  heroMediaUrl: string
  heroMediaAlt: string
  heroVideoThumbnail: string
  heroCta: string
  heroCtaUrl: string
  heroCtaSecondary: string
  heroCtaSecondaryUrl: string

  // Arrays
  stats: ProjectStat[]
  gallery: GalleryItem[]
  faqs: FaqItem[]
  usefulLinks: UsefulLink[]

  // SEO
  metaTitle: string
  metaDescription: string
  metaImage: string
  metaImageAlt: string
  keywords: string
  canonicalUrl: string
  ogTitle: string
  ogDescription: string
  ogImage: string
  ogType: string
  twitterCard: string
  twitterTitle: string
  twitterDescription: string
  twitterImage: string
  structuredDataJson: string
  jsonLdBlocks: string[]
  noIndex: boolean
  noFollow: boolean
}

const defaultValues: ProjectFormValues = {
  title: "",
  slug: "",
  summary: "",
  description: "",
  excerpt: "",
  clientName: "",
  status: "draft",
  projectStatus: "in_progress",
  isFeatured: false,
  projectDuration: "",
  projectValue: "",
  currency: "USD",

  location: "",
  street: "",
  city: "",
  state: "",
  postalCode: "",
  country: "",
  areasServed: "",

  coverImage: "",
  coverImageAlt: "",

  heroTitle: "",
  heroSubtitle: "",
  heroDescription: "",
  heroMediaType: "none",
  heroMediaUrl: "",
  heroMediaAlt: "",
  heroVideoThumbnail: "",
  heroCta: "Inquire About This Project",
  heroCtaUrl: "/contact",
  heroCtaSecondary: "",
  heroCtaSecondaryUrl: "",

  stats: [],
  gallery: [],
  faqs: [],
  usefulLinks: [],

  metaTitle: "",
  metaDescription: "",
  metaImage: "",
  metaImageAlt: "",
  keywords: "",
  canonicalUrl: "",
  ogTitle: "",
  ogDescription: "",
  ogImage: "",
  ogType: "article",
  twitterCard: "summary_large_image",
  twitterTitle: "",
  twitterDescription: "",
  twitterImage: "",
  structuredDataJson: "",
  jsonLdBlocks: [],
  noIndex: false,
  noFollow: false,
}

const parseJsonLdBlocks = (raw?: string): string[] => {
  if (!raw?.trim()) return []
  try {
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) {
      return parsed.map((b) => JSON.stringify(b, null, 2))
    }
    return [JSON.stringify(parsed, null, 2)]
  } catch {
    return [raw]
  }
}

export function ProjectFormSheet({
  open,
  onOpenChange,
  project,
  readOnly = false,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  project: AppProject | null
  readOnly?: boolean
}) {
  const isEdit = project !== null
  const createProject = useMutation(api.projects.create)
  const updateProject = useMutation(api.projects.update)
  const siteSettings = useQuery(api.siteSettings.get, { key: "global" })
  const allProjects = useQuery(api.projects.list)

  const [form, setForm] = useState<ProjectFormValues>(defaultValues)
  const [activeTab, setActiveTab] = useState("general")
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (project) {
      setForm({
        title: project.title ?? "",
        slug: project.slug ?? "",
        summary: project.summary ?? "",
        description: project.description ?? "",
        excerpt: project.excerpt ?? "",
        clientName: project.clientName ?? "",
        categoryId: project.categoryId,
        status: project.status ?? "draft",
        projectStatus: project.projectStatus ?? "in_progress",
        isFeatured: project.isFeatured ?? false,
        projectDuration: project.projectDuration ?? "",
        projectValue: project.projectValue ? String(project.projectValue) : "",
        currency: project.currency ?? "USD",

        location: project.location ?? "",
        street: project.street ?? "",
        city: project.city ?? "",
        state: project.state ?? "",
        postalCode: project.postalCode ?? "",
        country: project.country ?? "",
        areasServed: project.areaServed?.join(", ") ?? "",

        coverImage: project.coverImage ?? "",
        coverImageAlt: project.coverImageAlt ?? "",

        heroTitle: project.heroTitle ?? "",
        heroSubtitle: project.heroSubtitle ?? "",
        heroDescription: project.heroDescription ?? "",
        heroMediaType: project.heroMediaType ?? "none",
        heroMediaUrl: project.heroMediaUrl ?? "",
        heroMediaAlt: project.heroMediaAlt ?? "",
        heroVideoThumbnail: project.heroVideoThumbnail ?? "",
        heroCta: project.heroCta ?? "",
        heroCtaUrl: project.heroCtaUrl ?? "",
        heroCtaSecondary: project.heroCtaSecondary ?? "",
        heroCtaSecondaryUrl: project.heroCtaSecondaryUrl ?? "",

        stats: project.stats ?? [],
        gallery: project.gallery ?? [],
        faqs: project.faqs ?? [],
        usefulLinks: project.usefulLinks ?? [],

        metaTitle: project.metaTitle ?? "",
        metaDescription: project.metaDescription ?? "",
        metaImage: project.metaImage ?? "",
        metaImageAlt: project.metaImageAlt ?? "",
        keywords: project.keywords?.join(", ") ?? "",
        canonicalUrl: project.canonicalUrl ?? "",
        ogTitle: project.ogTitle ?? "",
        ogDescription: project.ogDescription ?? "",
        ogImage: project.ogImage ?? "",
        ogType: project.ogType ?? "article",
        twitterCard: project.twitterCard ?? "summary_large_image",
        twitterTitle: project.twitterTitle ?? "",
        twitterDescription: project.twitterDescription ?? "",
        twitterImage: project.twitterImage ?? "",
        structuredDataJson: project.structuredDataJson ?? "",
        jsonLdBlocks: parseJsonLdBlocks(project.structuredDataJson),
        noIndex: project.noIndex ?? false,
        noFollow: project.noFollow ?? false,
      })
    } else {
      setForm(defaultValues)
    }
    setActiveTab("general")
  }, [project, open])

  const slugify = (text: string) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "")
  }

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value
    if (!isEdit && (!form.slug || form.slug === slugify(form.title))) {
      setForm((prev) => ({ ...prev, title, slug: slugify(title) }))
    } else {
      setForm((prev) => ({ ...prev, title }))
    }
  }

  // Stats helpers
  const addStat = () => {
    setForm((prev) => ({
      ...prev,
      stats: [...prev.stats, { label: "", value: "" }],
    }))
  }
  const removeStat = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      stats: prev.stats.filter((_, i) => i !== idx),
    }))
  }
  const updateStat = (idx: number, field: keyof ProjectStat, val: string) => {
    setForm((prev) => ({
      ...prev,
      stats: prev.stats.map((item, i) =>
        i === idx ? { ...item, [field]: val } : item
      ),
    }))
  }

  // FAQ helpers
  const addFaq = () => {
    setForm((prev) => ({
      ...prev,
      faqs: [...prev.faqs, { question: "", answer: "" }],
    }))
  }
  const removeFaq = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      faqs: prev.faqs.filter((_, i) => i !== idx),
    }))
  }
  const updateFaq = (idx: number, field: keyof FaqItem, val: string) => {
    setForm((prev) => ({
      ...prev,
      faqs: prev.faqs.map((item, i) =>
        i === idx ? { ...item, [field]: val } : item
      ),
    }))
  }

  // Gallery helpers
  const addGalleryItem = () => {
    setForm((prev) => ({
      ...prev,
      gallery: [...prev.gallery, { mediaUrl: "", mediaType: "image", caption: "" }],
    }))
  }
  const removeGalleryItem = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((_, i) => i !== idx),
    }))
  }
  const updateGalleryItem = (
    idx: number,
    field: keyof GalleryItem,
    val: string | "image" | "video"
  ) => {
    setForm((prev) => ({
      ...prev,
      gallery: prev.gallery.map((item, i) =>
        i === idx ? { ...item, [field]: val } : item
      ),
    }))
  }

  // Useful links helpers
  const addUsefulLink = () => {
    setForm((prev) => ({
      ...prev,
      usefulLinks: [...prev.usefulLinks, { label: "", url: "", isExternal: true }],
    }))
  }
  const removeUsefulLink = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      usefulLinks: prev.usefulLinks.filter((_, i) => i !== idx),
    }))
  }
  const updateUsefulLink = (
    idx: number,
    field: keyof UsefulLink,
    val: string | boolean
  ) => {
    setForm((prev) => ({
      ...prev,
      usefulLinks: prev.usefulLinks.map((item, i) =>
        i === idx ? { ...item, [field]: val } : item
      ),
    }))
  }

  // JSON-LD block helpers
  const addJsonLdBlock = () => {
    setForm((prev) => ({
      ...prev,
      jsonLdBlocks: [
        ...prev.jsonLdBlocks,
        JSON.stringify(
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "",
          },
          null,
          2
        ),
      ],
    }))
  }

  const removeJsonLdBlock = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      jsonLdBlocks: prev.jsonLdBlocks.filter((_, i) => i !== idx),
    }))
  }

  const updateJsonLdBlock = (idx: number, val: string) => {
    setForm((prev) => ({
      ...prev,
      jsonLdBlocks: prev.jsonLdBlocks.map((b, i) => (i === idx ? val : b)),
    }))
  }

  const SITE_URL = "https://joricbuilders.co.ke"

  const stripHtml = (html: string) =>
    html
      .replace(/<[^>]*>/g, " ")
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/\s+/g, " ")
      .trim()

  const getKeywordList = () => {
    const base = form.keywords
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean)
    const generated = [
      form.title,
      form.title && `${form.title} Kenya`,
      form.title && `${form.title} case study`,
      form.title && `${form.title} construction project`,
      "construction projects Kenya",
      "building projects Nairobi",
      "general contractor Kenya",
      "Joric Builders",
    ].filter((k): k is string => Boolean(k))
    return Array.from(new Set([...base, ...generated].map((k) => k.trim())))
  }

  const generateSeoFields = () => {
    const keywords = getKeywordList()
    const firstKeywords = keywords.slice(0, 3)
    const metaTitle =
      [form.title, ...firstKeywords].filter(Boolean).join(" | ") ||
      `${form.title} | Joric Builders`
    const descSource =
      form.summary.trim() ||
      stripHtml(form.description).split(/(?<=[.!?])\s/)[0] ||
      form.title
    const metaDescription = descSource.slice(0, 160)
    const slug = form.slug || slugify(form.title)
    const pageUrl = `${SITE_URL}/projects/${slug}`
    const image =
      form.metaImage || form.coverImage || form.heroMediaUrl || ""

    setForm((prev) => ({
      ...prev,
      metaTitle,
      metaDescription,
      keywords: keywords.join(", "),
      canonicalUrl: pageUrl,
      ogTitle: metaTitle,
      ogDescription: metaDescription,
      ogImage: image,
      ogType: "article",
      twitterCard: "summary_large_image",
      twitterTitle: metaTitle,
      twitterDescription: metaDescription,
      twitterImage: image,
    }))
    toast.success("SEO fields generated — review and edit before saving")
  }

  const generateJsonLd = () => {
    const site = siteSettings as Record<string, string | undefined> | null | undefined
    const siteName = site?.siteName || "Joric Builders"
    const siteUrl = site?.siteUrl || SITE_URL
    const logoUrl = site?.logoUrl
      ? site.logoUrl.startsWith("http")
        ? site.logoUrl
        : `${SITE_URL}${site.logoUrl}`
      : `${SITE_URL}/logo.png`
    const socials = [
      site?.facebook,
      site?.instagram,
      site?.twitter,
      site?.linkedin,
      site?.youtube,
      site?.tiktok,
    ].filter(Boolean)

    const addressParts = (site?.address || "").split(",").map((s: string) => s.trim())
    const organization = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: siteName,
      url: siteUrl,
      logo: logoUrl,
      description: site?.siteDescription || site?.siteTagline || "",
      slogan: site?.siteTagline || undefined,
      email: site?.email || undefined,
      telephone: site?.phone || undefined,
      address: addressParts.length
        ? {
            "@type": "PostalAddress",
            streetAddress: addressParts[0],
            addressLocality: addressParts[1] || undefined,
            addressCountry: "KE",
          }
        : undefined,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: site?.phone || undefined,
        email: site?.email || undefined,
        contactType: "customer service",
        areaServed: "KE",
        availableLanguage: ["English", "Swahili"],
      },
      sameAs: socials.length ? socials : undefined,
      taxID: site?.taxId || undefined,
      identifier: [
        site?.businessRegistration
          ? {
              "@type": "PropertyValue",
              name: "Business Registration",
              value: site.businessRegistration,
            }
          : null,
        site?.licenseNumber
          ? {
              "@type": "PropertyValue",
              name: "NCA License",
              value: site.licenseNumber,
            }
          : null,
      ].filter(Boolean),
    }

    const website = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: siteName,
      url: siteUrl,
      description: site?.siteDescription || "",
      publisher: { "@id": `${siteUrl}/#organization` },
    }

    const slug = form.slug || slugify(form.title)
    const pageUrl = `${SITE_URL}/projects/${slug}`
    const keywords = getKeywordList()
    const areas = form.areasServed
      .split(",")
      .map((a) => a.trim())
      .filter(Boolean)
    const projectAreas =
      areas.length > 0
        ? areas
        : [form.location, "Nairobi", "Kenya"].filter((a): a is string => Boolean(a))

    const projectSchema: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      "@id": `${pageUrl}#project`,
      name: form.title,
      description: stripHtml(form.description) || form.summary,
      url: pageUrl,
      image: form.coverImage || form.heroMediaUrl || form.metaImage || undefined,
      keywords: keywords.join(", "),
      creator: { "@id": `${siteUrl}/#organization` },
      provider: { "@id": `${siteUrl}/#organization` },
      contentLocation: projectAreas.map((name) => ({
        "@type": "Place",
        name,
      })),
      areaServed: projectAreas.map((name) => ({
        "@type": "Place",
        name,
      })),
    }
    if (form.clientName.trim()) {
      projectSchema.about = { "@type": "Organization", name: form.clientName.trim() }
    }
    if (form.projectValue) {
      projectSchema.isPartOf = undefined
      projectSchema.offers = {
        "@type": "Offer",
        price: Number(form.projectValue),
        priceCurrency: form.currency || "KES",
      }
    }

    const webPage = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: form.metaTitle || form.title,
      description: form.metaDescription || form.summary,
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${pageUrl}#project` },
      primaryImageOfPage: form.metaImage || form.coverImage || undefined,
    }

    const publishedProjects = ((allProjects || []) as { status?: string; title: string; slug: string }[])
      .filter((p) => p.status === "published")
      .slice(0, 20)

    const itemList = publishedProjects.length
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          "@id": `${SITE_URL}/projects#itemlist`,
          name: "Joric Builders Projects",
          itemListElement: publishedProjects.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: p.title,
            url: `${SITE_URL}/projects/${p.slug}`,
          })),
        }
      : null

    const breadcrumb = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/projects` },
        { "@type": "ListItem", position: 3, name: form.title, item: pageUrl },
      ],
    }

    const blocks: Record<string, unknown>[] = [organization, website, projectSchema, webPage]
    if (itemList) blocks.push(itemList)

    const validFaqs = form.faqs.filter(
      (f) => f.question.trim() && f.answer.trim()
    )
    if (validFaqs.length) {
      blocks.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: validFaqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: stripHtml(f.answer) },
        })),
      })
    }

    blocks.push(breadcrumb)

    setForm((prev) => ({
      ...prev,
      jsonLdBlocks: blocks.map((b) => JSON.stringify(b, null, 2)),
      structuredDataJson: JSON.stringify(blocks, null, 2),
    }))
    toast.success(
      `JSON-LD generated — ${blocks.length} schema blocks (editable)`
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (readOnly) return
    if (!form.title.trim()) {
      toast.error("Project title is required")
      setActiveTab("general")
      return
    }
    if (!form.slug.trim()) {
      toast.error("Project slug is required")
      setActiveTab("general")
      return
    }
    if (!form.summary.trim()) {
      toast.error("Project summary is required")
      setActiveTab("general")
      return
    }
    if (!form.description.trim()) {
      toast.error("Detailed description is required")
      setActiveTab("content")
      return
    }

    setIsSubmitting(true)
    try {
      const keywordsArray = form.keywords
        ? form.keywords
            .split(",")
            .map((k) => k.trim())
            .filter(Boolean)
        : undefined

      const payload = {
        title: form.title.trim(),
        slug: form.slug.trim(),
        summary: form.summary.trim(),
        description: form.description,
        excerpt: form.excerpt.trim() || undefined,
        clientName: form.clientName.trim() || undefined,
        categoryId: form.categoryId || undefined,
        status: form.status,
        projectStatus: form.projectStatus,
        isFeatured: form.isFeatured,
        projectDuration: form.projectDuration.trim() || undefined,
        projectValue: form.projectValue ? Number(form.projectValue) : undefined,
        currency: form.currency.trim() || undefined,

        location: form.location.trim() || undefined,
        street: form.street.trim() || undefined,
        city: form.city.trim() || undefined,
        state: form.state.trim() || undefined,
        postalCode: form.postalCode.trim() || undefined,
        country: form.country.trim() || undefined,
        areaServed: form.areasServed
          ? form.areasServed
              .split(",")
              .map((a) => a.trim())
              .filter(Boolean)
          : undefined,

        coverImage: form.coverImage.trim() || undefined,
        coverImageAlt: form.coverImageAlt.trim() || undefined,

        heroTitle: form.heroTitle.trim() || undefined,
        heroSubtitle: form.heroSubtitle.trim() || undefined,
        heroDescription: form.heroDescription.trim() || undefined,
        heroMediaType: form.heroMediaType,
        heroMediaUrl: form.heroMediaUrl.trim() || undefined,
        heroMediaAlt: form.heroMediaAlt.trim() || undefined,
        heroVideoThumbnail: form.heroVideoThumbnail.trim() || undefined,
        heroCta: form.heroCta.trim() || undefined,
        heroCtaUrl: form.heroCtaUrl.trim() || undefined,
        heroCtaSecondary: form.heroCtaSecondary.trim() || undefined,
        heroCtaSecondaryUrl: form.heroCtaSecondaryUrl.trim() || undefined,

        stats: form.stats.filter((s) => s.label.trim().length > 0),
        gallery: form.gallery.filter((g) => g.mediaUrl.trim().length > 0),
        faqs: form.faqs.filter((f) => f.question.trim().length > 0),
        usefulLinks: form.usefulLinks.filter(
          (u) => u.label.trim().length > 0 && u.url.trim().length > 0
        ),

        metaTitle: form.metaTitle.trim() || undefined,
        metaDescription: form.metaDescription.trim() || undefined,
        metaImage: form.metaImage.trim() || undefined,
        metaImageAlt: form.metaImageAlt.trim() || undefined,
        keywords: keywordsArray,
        canonicalUrl: form.canonicalUrl.trim() || undefined,
        ogTitle: form.ogTitle.trim() || undefined,
        ogDescription: form.ogDescription.trim() || undefined,
        ogImage: form.ogImage.trim() || undefined,
        ogType: form.ogType.trim() || undefined,
        twitterCard: form.twitterCard.trim() || undefined,
        twitterTitle: form.twitterTitle.trim() || undefined,
        twitterDescription: form.twitterDescription.trim() || undefined,
        twitterImage: form.twitterImage.trim() || undefined,
        structuredDataJson:
          form.structuredDataJson.trim() ||
          (() => {
            const valid = form.jsonLdBlocks
              .map((b) => b.trim())
              .filter(Boolean)
              .map((b) => {
                try {
                  return JSON.parse(b)
                } catch {
                  return null
                }
              })
              .filter(Boolean)
            return valid.length ? JSON.stringify(valid, null, 2) : undefined
          })(),
        noIndex: form.noIndex,
        noFollow: form.noFollow,
      }

      if (isEdit && project) {
        await updateProject({ id: project._id, ...payload })
        toast.success("Project updated successfully")
      } else {
        await createProject(payload)
        toast.success("Project created successfully")
      }
      onOpenChange(false)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save project")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className={cn(
          "flex w-full data-[side=right]:w-full md:w-3/4 md:max-w-[75vw] md:data-[side=right]:w-3/4 md:data-[side=right]:max-w-[75vw] flex-col gap-0 overflow-y-auto p-0",
          readOnly && "service-form-readonly"
        )}
      >
        <SheetHeader className="border-b px-6 py-4">
          <SheetTitle className="text-xl font-bold flex items-center gap-2">
            <Building className="size-5 text-primary" />
            {readOnly
              ? "View Project"
              : isEdit
                ? "Edit Project"
                : "Add New Project"}
          </SheetTitle>
          <SheetDescription>
            {readOnly
              ? "Read-only view of this project's details."
              : "Document construction portfolio items, technical specs, hero media, gallery, and SEO."}
          </SheetDescription>
        </SheetHeader>

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col justify-between">
          <fieldset disabled={readOnly} className="contents">
          <div className="p-6">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              {/* Tab Navigation */}
              <div className="overflow-x-auto no-scrollbar pb-2">
                <TabsList className="inline-flex w-full justify-start gap-1 p-1 bg-muted/60">
                  <TabsTrigger value="general" className="gap-1.5 text-xs">
                    <FileText className="size-3.5" /> General
                  </TabsTrigger>
                  <TabsTrigger value="content" className="gap-1.5 text-xs">
                    <Sparkles className="size-3.5" /> Detailed Content
                  </TabsTrigger>
                  <TabsTrigger value="hero" className="gap-1.5 text-xs">
                    <Building className="size-3.5" /> Hero Section
                  </TabsTrigger>
                  <TabsTrigger value="gallery" className="gap-1.5 text-xs">
                    <ImageIcon className="size-3.5" /> Gallery
                  </TabsTrigger>
                  <TabsTrigger value="faqs" className="gap-1.5 text-xs">
                    <HelpCircle className="size-3.5" /> FAQs
                  </TabsTrigger>
                  <TabsTrigger value="links" className="gap-1.5 text-xs">
                    <Globe className="size-3.5" /> Links
                  </TabsTrigger>
                  <TabsTrigger value="seo" className="gap-1.5 text-xs">
                    <Share2 className="size-3.5" /> SEO
                  </TabsTrigger>
                </TabsList>
              </div>

              {/* TAB 1: GENERAL */}
              <TabsContent value="general" className="space-y-4 pt-3">
                <div className="grid gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="proj-title" className="text-muted-foreground text-xs font-semibold">
                      Project Title <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="proj-title"
                      placeholder="e.g. Apex Luxury Residences & Towers"
                      value={form.title}
                      onChange={handleTitleChange}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="proj-slug" className="text-muted-foreground text-xs font-semibold">
                        URL Slug <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="proj-slug"
                        placeholder="apex-luxury-residences"
                        value={form.slug}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, slug: e.target.value }))
                        }
                        required
                        className="font-mono text-xs"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="proj-client" className="text-muted-foreground text-xs font-semibold">
                        Client / Owner Name
                      </Label>
                      <Input
                        id="proj-client"
                        placeholder="e.g. Westfall Real Estate Group"
                        value={form.clientName}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, clientName: e.target.value }))
                        }
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="projectStatus" className="text-muted-foreground text-xs font-semibold">
                        Construction Progress
                      </Label>
                      <Select
                        value={form.projectStatus}
                        onValueChange={(val) => {
                          if (val) setForm((prev) => ({ ...prev, projectStatus: val as ProjectFormValues["projectStatus"] }))
                        }}
                      >
                        <SelectTrigger id="projectStatus">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="planning">Planning & Permitting</SelectItem>
                          <SelectItem value="in_progress">In Progress (Active Site)</SelectItem>
                          <SelectItem value="completed">Completed / Handed Over</SelectItem>
                          <SelectItem value="on_hold">On Hold</SelectItem>
                          <SelectItem value="cancelled">Cancelled</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="proj-status" className="text-muted-foreground text-xs font-semibold">
                        Website CMS Status
                      </Label>
                      <Select
                        value={form.status}
                        onValueChange={(val) => {
                          if (val) setForm((prev) => ({ ...prev, status: val as "draft" | "published" | "archived" }))
                        }}
                      >
                        <SelectTrigger id="proj-status">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="draft">Draft (Private)</SelectItem>
                          <SelectItem value="published">Published (Live Portfolio)</SelectItem>
                          <SelectItem value="archived">Archived</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="proj-summary" className="text-muted-foreground text-xs font-semibold">
                      Short Summary <span className="text-destructive">*</span>
                    </Label>
                    <textarea
                      id="proj-summary"
                      rows={3}
                      placeholder="High-level overview of project scope, architect, and outcomes..."
                      value={form.summary}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, summary: e.target.value }))
                      }
                      className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs focus:outline-hidden focus:ring-1 focus:ring-ring"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="proj-location" className="text-muted-foreground text-xs font-semibold">
                        Location / City
                      </Label>
                      <Input
                        id="proj-location"
                        placeholder="e.g. Nairobi, Kenya"
                        value={form.location}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, location: e.target.value }))
                        }
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="proj-duration" className="text-muted-foreground text-xs font-semibold">
                        Project Duration
                      </Label>
                      <Input
                        id="proj-duration"
                        placeholder="e.g. 18 Months"
                        value={form.projectDuration}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            projectDuration: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="proj-areas" className="text-muted-foreground text-xs font-semibold">
                        Areas Served
                      </Label>
                      <Input
                        id="proj-areas"
                        placeholder="e.g. Nairobi, Kiambu, Nakuru, Kenya"
                        value={form.areasServed}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            areasServed: e.target.value,
                          }))
                        }
                      />
                      <p className="text-[11px] text-muted-foreground">
                        Comma-separated locations used in schema areaServed and JSON-LD.
                      </p>
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="proj-country" className="text-muted-foreground text-xs font-semibold">
                        Country
                      </Label>
                      <Input
                        id="proj-country"
                        placeholder="Kenya"
                        value={form.country}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, country: e.target.value }))
                        }
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="space-y-1.5 col-span-2">
                      <Label htmlFor="proj-val" className="text-muted-foreground text-xs font-semibold">
                        Project Contract Value
                      </Label>
                      <Input
                        id="proj-val"
                        type="number"
                        placeholder="e.g. 12500000"
                        value={form.projectValue}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            projectValue: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="proj-curr" className="text-muted-foreground text-xs font-semibold">
                        Currency
                      </Label>
                      <Input
                        id="proj-curr"
                        placeholder="USD"
                        value={form.currency}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, currency: e.target.value }))
                        }
                      />
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 pt-2">
                    <Checkbox
                      id="proj-featured"
                      checked={form.isFeatured}
                      onCheckedChange={(val) =>
                        setForm((prev) => ({ ...prev, isFeatured: !!val }))
                      }
                    />
                    <Label
                      htmlFor="proj-featured"
                      className="text-sm font-medium cursor-pointer"
                    >
                      Featured project (featured in top carousel on home page and portfolio header)
                    </Label>
                  </div>
                </div>
              </TabsContent>

              {/* TAB 2: DETAILED CONTENT (RICH TEXT + STATS) */}
              <TabsContent value="content" className="space-y-4 pt-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-muted-foreground text-xs font-semibold">
                      Detailed Project Case Study & Description <span className="text-destructive">*</span>
                    </Label>
                    <span className="text-[11px] text-muted-foreground">
                      WYSIWYG Rich Text Editor
                    </span>
                  </div>
                  {readOnly ? (
                    form.description ? (
                      <div className="rounded-md border bg-muted/30 p-4">
                        <RichText content={form.description} />
                      </div>
                    ) : (
                      <div className="rounded-md border border-dashed p-4 text-center text-xs text-muted-foreground">
                        No description added.
                      </div>
                    )
                  ) : (
                    <RichTextEditor
                      value={form.description}
                      onChange={(html) =>
                        setForm((prev) => ({ ...prev, description: html }))
                      }
                      placeholder="Comprehensive construction case study: structural challenges, architectural milestones, site conditions, LEED ratings, finishings..."
                      minHeight="280px"
                    />
                  )}
                </div>

                <div className="space-y-3 pt-3 border-t">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-muted-foreground text-xs font-semibold">
                        Key Project Metrics & Stats
                      </Label>
                      <p className="text-[11px] text-muted-foreground">
                        Showcase quantitative achievements (e.g. &quot;50,000 sq.ft&quot;, &quot;24 Floors&quot;).
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={addStat}
                      className="h-8 gap-1"
                    >
                      <Plus className="size-3.5" /> Add Metric
                    </Button>
                  </div>

                  {form.stats.length === 0 ? (
                    <div className="rounded-md border border-dashed p-4 text-center text-xs text-muted-foreground">
                      No key metrics added yet.
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {form.stats.map((stat, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 rounded-md border p-2.5 bg-muted/20"
                        >
                          <div className="grid flex-1 gap-2 sm:grid-cols-3">
                            <Input
                              placeholder="Label (e.g. Gross Floor Area)"
                              value={stat.label}
                              onChange={(e) =>
                                updateStat(idx, "label", e.target.value)
                              }
                              className="text-sm"
                            />
                            <Input
                              placeholder="Value (e.g. 120,000)"
                              value={stat.value}
                              onChange={(e) =>
                                updateStat(idx, "value", e.target.value)
                              }
                              className="text-sm"
                            />
                            <Input
                              placeholder="Unit (e.g. sq. ft)"
                              value={stat.unit ?? ""}
                              onChange={(e) =>
                                updateStat(idx, "unit", e.target.value)
                              }
                              className="text-sm"
                            />
                          </div>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-xs"
                            onClick={() => removeStat(idx)}
                            className="text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="size-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </TabsContent>

              {/* TAB 3: HERO SECTION */}
              <TabsContent value="hero" className="space-y-4 pt-3">
                <div className="grid gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="projHeroTitle" className="text-muted-foreground text-xs font-semibold">
                      Hero Headline
                    </Label>
                    <Input
                      id="projHeroTitle"
                      placeholder="e.g. Transforming the Urban Skyline"
                      value={form.heroTitle}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, heroTitle: e.target.value }))
                      }
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="projHeroSubtitle" className="text-muted-foreground text-xs font-semibold">
                      Hero Subtitle / Tagline
                    </Label>
                    <Input
                      id="projHeroSubtitle"
                      placeholder="A 40-storey architectural masterpiece constructed in record time"
                      value={form.heroSubtitle}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          heroSubtitle: e.target.value,
                        }))
                      }
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="projHeroDesc" className="text-muted-foreground text-xs font-semibold">
                      Hero Description
                    </Label>
                    <textarea
                      id="projHeroDesc"
                      rows={2}
                      placeholder="Introductory hero summary..."
                      value={form.heroDescription}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          heroDescription: e.target.value,
                        }))
                      }
                      className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs focus:outline-hidden focus:ring-1 focus:ring-ring"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="projHeroMediaType" className="text-muted-foreground text-xs font-semibold">
                        Hero Media Type
                      </Label>
                      <Select
                        value={form.heroMediaType}
                        onValueChange={(val) => {
                          if (val) setForm((prev) => ({ ...prev, heroMediaType: val as "image" | "video" | "none" }))
                        }}
                      >
                        <SelectTrigger id="projHeroMediaType">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">None</SelectItem>
                          <SelectItem value="image">Image</SelectItem>
                          <SelectItem value="video">Video</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="projHeroMediaUrl" className="text-muted-foreground text-xs font-semibold">
                        Hero Media URL
                      </Label>
                      <Input
                        id="projHeroMediaUrl"
                        placeholder="https://..."
                        value={form.heroMediaUrl}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            heroMediaUrl: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="projHeroCta" className="text-muted-foreground text-xs font-semibold">
                        Primary CTA Text
                      </Label>
                      <Input
                        id="projHeroCta"
                        placeholder="Inquire About This Project"
                        value={form.heroCta}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, heroCta: e.target.value }))
                        }
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="projHeroCtaUrl" className="text-muted-foreground text-xs font-semibold">
                        Primary CTA Link
                      </Label>
                      <Input
                        id="projHeroCtaUrl"
                        placeholder="/contact"
                        value={form.heroCtaUrl}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            heroCtaUrl: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* TAB 4: GALLERY */}
              <TabsContent value="gallery" className="space-y-4 pt-3">
                <div className="grid gap-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="projCover" className="text-muted-foreground text-xs font-semibold">
                        Cover Image URL
                      </Label>
                      <Input
                        id="projCover"
                        placeholder="https://..."
                        value={form.coverImage}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            coverImage: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="projCoverAlt" className="text-muted-foreground text-xs font-semibold">
                        Cover Image Alt Text
                      </Label>
                      <Input
                        id="projCoverAlt"
                        placeholder="Alt text describing project photo..."
                        value={form.coverImageAlt}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            coverImageAlt: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>

                  <div className="space-y-3 pt-3 border-t">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-muted-foreground text-xs font-semibold">
                          Project Construction Gallery
                        </Label>
                        <p className="text-[11px] text-muted-foreground">
                          Site progress photos, aerial drone shots, and architectural renders.
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={addGalleryItem}
                        className="h-8 gap-1"
                      >
                        <Plus className="size-3.5" /> Add Photo
                      </Button>
                    </div>

                    {form.gallery.length === 0 ? (
                      <div className="rounded-md border border-dashed p-4 text-center text-xs text-muted-foreground">
                        No photos added yet.
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        {form.gallery.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex flex-col gap-2 rounded-md border p-3 bg-muted/20"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium">
                                Photo #{idx + 1}
                              </span>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon-xs"
                                onClick={() => removeGalleryItem(idx)}
                                className="text-destructive hover:bg-destructive/10"
                              >
                                <Trash2 className="size-4" />
                              </Button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                              <Input
                                placeholder="Media URL (Image or Drone Video)"
                                value={item.mediaUrl}
                                onChange={(e) =>
                                  updateGalleryItem(idx, "mediaUrl", e.target.value)
                                }
                                className="text-sm col-span-2"
                              />
                              <Select
                                value={item.mediaType}
                                onValueChange={(val) => {
                                  if (val) updateGalleryItem(idx, "mediaType", val as "image" | "video")
                                }}
                              >
                                <SelectTrigger className="text-sm h-8">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="image">Image</SelectItem>
                                  <SelectItem value="video">Video</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <Input
                              placeholder="Caption (e.g. Foundation pour completed - Oct 2025)..."
                              value={item.caption ?? ""}
                              onChange={(e) =>
                                updateGalleryItem(idx, "caption", e.target.value)
                              }
                              className="text-sm"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>

              {/* TAB 5: FAQS */}
              <TabsContent value="faqs" className="space-y-4 pt-3">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-muted-foreground text-xs font-semibold">
                      Project FAQs
                    </Label>
                    <p className="text-[11px] text-muted-foreground">
                      Common client questions about this build (permits, completion, sustainability).
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addFaq}
                    className="h-8 gap-1"
                  >
                    <Plus className="size-3.5" /> Add FAQ
                  </Button>
                </div>

                {form.faqs.length === 0 ? (
                  <div className="rounded-md border border-dashed p-4 text-center text-xs text-muted-foreground">
                    No FAQs added.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {form.faqs.map((faq, idx) => (
                      <div
                        key={idx}
                        className="rounded-md border p-3 bg-muted/20 space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <Label className="text-sm font-medium text-muted-foreground">
                            Question #{idx + 1}
                          </Label>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-xs"
                            onClick={() => removeFaq(idx)}
                            className="text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="size-4" />
                          </Button>
                        </div>
                        <Input
                          placeholder="Question..."
                          value={faq.question}
                          onChange={(e) =>
                            updateFaq(idx, "question", e.target.value)
                          }
                          className="text-sm font-medium"
                        />
                        <textarea
                          rows={2}
                          placeholder="Answer..."
                          value={faq.answer}
                          onChange={(e) => updateFaq(idx, "answer", e.target.value)}
                          className="w-full rounded-md border border-input bg-transparent px-3 py-1.5 text-sm shadow-xs focus:outline-hidden focus:ring-1 focus:ring-ring"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </TabsContent>

              {/* TAB 6: USEFUL LINKS */}
              <TabsContent value="links" className="space-y-4 pt-3">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-muted-foreground text-xs font-semibold">
                      Useful Links & Backlinks
                    </Label>
                    <p className="text-[11px] text-muted-foreground">
                      Architectural firm credits, municipal approvals, press features.
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addUsefulLink}
                    className="h-8 gap-1"
                  >
                    <Plus className="size-3.5" /> Add Link
                  </Button>
                </div>

                {form.usefulLinks.length === 0 ? (
                  <div className="rounded-md border border-dashed p-4 text-center text-xs text-muted-foreground">
                    No resource links added yet.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {form.usefulLinks.map((link, idx) => (
                      <div
                        key={idx}
                        className="rounded-md border p-3 bg-muted/20 space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Link #{idx + 1}</span>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-xs"
                            onClick={() => removeUsefulLink(idx)}
                            className="text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="size-4" />
                          </Button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          <Input
                            placeholder="Link label (e.g. Lead Architect Portfolio)"
                            value={link.label}
                            onChange={(e) =>
                              updateUsefulLink(idx, "label", e.target.value)
                            }
                            className="text-sm"
                          />
                          <Input
                            placeholder="URL (https://...)"
                            value={link.url}
                            onChange={(e) =>
                              updateUsefulLink(idx, "url", e.target.value)
                            }
                            className="text-sm"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </TabsContent>

              {/* TAB 7: SEO */}
              <TabsContent value="seo" className="space-y-4 pt-3">
                {/* SEO Assistant */}
                <div className="rounded-lg border border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5 p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-accent/15 text-accent">
                      <Wand2 className="size-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-foreground">
                        SEO Assistant
                      </p>
                      <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
                        Auto-fill meta titles, descriptions, keywords, canonical
                        URL, Open Graph, Twitter cards, and a complete JSON-LD
                        schema graph (Organization, WebSite, CreativeWork,
                        WebPage, ItemList, FAQPage, BreadcrumbList) using your
                        site settings. Everything stays editable.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Button
                          type="button"
                          size="sm"
                          onClick={generateSeoFields}
                          className="h-8 gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90"
                        >
                          <Wand2 className="size-3.5" />
                          Generate SEO Fields
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={generateJsonLd}
                          className="h-8 gap-1.5 border-accent/40 text-accent hover:bg-accent/10"
                        >
                          <Braces className="size-3.5" />
                          Generate JSON-LD
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-border bg-muted/30 p-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Search &amp; Social Optimization
                  </p>
                  <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                    Recommended limits are shown live — content is never cut,
                    overflow is flagged with the excess character count.
                  </p>
                </div>

                <div className="grid gap-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="projMetaTitle" className="text-muted-foreground text-xs font-semibold">
                        Meta Title
                      </Label>
                      <span
                        className={cn(
                          "text-[11px] tabular-nums",
                          form.metaTitle.length > 60
                            ? "font-semibold text-destructive"
                            : "text-muted-foreground"
                        )}
                      >
                        {form.metaTitle.length}/60
                        {form.metaTitle.length > 60 &&
                          ` (+${form.metaTitle.length - 60} over limit)`}
                      </span>
                    </div>
                    <Input
                      id="projMetaTitle"
                      placeholder="e.g. Apex Residential Towers Case Study | Joric Builders"
                      value={form.metaTitle}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, metaTitle: e.target.value }))
                      }
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="projMetaDesc" className="text-muted-foreground text-xs font-semibold">
                        Meta Description
                      </Label>
                      <span
                        className={cn(
                          "text-[11px] tabular-nums",
                          form.metaDescription.length > 160
                            ? "font-semibold text-destructive"
                            : "text-muted-foreground"
                        )}
                      >
                        {form.metaDescription.length}/160
                        {form.metaDescription.length > 160 &&
                          ` (+${form.metaDescription.length - 160} over limit)`}
                      </span>
                    </div>
                    <textarea
                      id="projMetaDesc"
                      rows={2}
                      placeholder="Search engine snippet describing this project..."
                      value={form.metaDescription}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          metaDescription: e.target.value,
                        }))
                      }
                      className="w-full rounded-md border border-input bg-transparent px-3 py-1.5 text-sm shadow-xs focus:outline-hidden focus:ring-1 focus:ring-ring"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="projMetaImg" className="text-muted-foreground text-xs font-semibold">
                        Social Share / Meta Image URL
                      </Label>
                      <Input
                        id="projMetaImg"
                        placeholder="https://..."
                        value={form.metaImage}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, metaImage: e.target.value }))
                        }
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="projMetaImgAlt" className="text-muted-foreground text-xs font-semibold">
                        Meta Image Alt Text
                      </Label>
                      <Input
                        id="projMetaImgAlt"
                        placeholder="Alt text for social share image"
                        value={form.metaImageAlt}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            metaImageAlt: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="projKeywords" className="text-muted-foreground text-xs font-semibold">
                        Keywords
                      </Label>
                      <span className="text-[11px] text-muted-foreground">
                        {getKeywordList().length} keywords — feeds JSON-LD
                      </span>
                    </div>
                    <Input
                      id="projKeywords"
                      placeholder="luxury residences, high-rise construction, general contractor"
                      value={form.keywords}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, keywords: e.target.value }))
                      }
                    />
                    <p className="text-[11px] text-muted-foreground">
                      Comma-separated. The generator merges these with project,
                      location, and brand keywords automatically.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="projCanonical" className="text-muted-foreground text-xs font-semibold">
                      Canonical URL
                    </Label>
                    <Input
                      id="projCanonical"
                      placeholder="https://joricbuilders.co.ke/projects/..."
                      value={form.canonicalUrl}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          canonicalUrl: e.target.value,
                        }))
                      }
                    />
                  </div>

                  {/* Open Graph */}
                  <div className="rounded-md border border-border p-3 space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-primary">
                      Open Graph
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <Label htmlFor="projOgTitle" className="text-muted-foreground text-xs font-semibold">
                          OG Title
                        </Label>
                        <Input
                          id="projOgTitle"
                          value={form.ogTitle}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, ogTitle: e.target.value }))
                          }
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="projOgType" className="text-muted-foreground text-xs font-semibold">
                          OG Type
                        </Label>
                        <Input
                          id="projOgType"
                          value={form.ogType}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, ogType: e.target.value }))
                          }
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="projOgDesc" className="text-muted-foreground text-xs font-semibold">
                        OG Description
                      </Label>
                      <textarea
                        id="projOgDesc"
                        rows={2}
                        value={form.ogDescription}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            ogDescription: e.target.value,
                          }))
                        }
                        className="w-full rounded-md border border-input bg-transparent px-3 py-1.5 text-sm shadow-xs focus:outline-hidden focus:ring-1 focus:ring-ring"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="projOgImg" className="text-muted-foreground text-xs font-semibold">
                        OG Image URL
                      </Label>
                      <Input
                        id="projOgImg"
                        value={form.ogImage}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, ogImage: e.target.value }))
                        }
                      />
                    </div>
                  </div>

                  {/* Twitter */}
                  <div className="rounded-md border border-border p-3 space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-primary">
                      Twitter Card
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <Label htmlFor="projTwCard" className="text-muted-foreground text-xs font-semibold">
                          Card Type
                        </Label>
                        <Input
                          id="projTwCard"
                          value={form.twitterCard}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              twitterCard: e.target.value,
                            }))
                          }
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="projTwTitle" className="text-muted-foreground text-xs font-semibold">
                          Twitter Title
                        </Label>
                        <Input
                          id="projTwTitle"
                          value={form.twitterTitle}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              twitterTitle: e.target.value,
                            }))
                          }
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="projTwDesc" className="text-muted-foreground text-xs font-semibold">
                        Twitter Description
                      </Label>
                      <textarea
                        id="projTwDesc"
                        rows={2}
                        value={form.twitterDescription}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            twitterDescription: e.target.value,
                          }))
                        }
                        className="w-full rounded-md border border-input bg-transparent px-3 py-1.5 text-sm shadow-xs focus:outline-hidden focus:ring-1 focus:ring-ring"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="projTwImg" className="text-muted-foreground text-xs font-semibold">
                        Twitter Image URL
                      </Label>
                      <Input
                        id="projTwImg"
                        value={form.twitterImage}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            twitterImage: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-6 pt-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="projNoIndex"
                        checked={form.noIndex}
                        onCheckedChange={(val) =>
                          setForm((prev) => ({ ...prev, noIndex: !!val }))
                        }
                      />
                      <Label htmlFor="projNoIndex" className="text-xs cursor-pointer">
                        No Index (exclude from Google)
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="projNoFollow"
                        checked={form.noFollow}
                        onCheckedChange={(val) =>
                          setForm((prev) => ({ ...prev, noFollow: !!val }))
                        }
                      />
                      <Label htmlFor="projNoFollow" className="text-xs cursor-pointer">
                        No Follow
                      </Label>
                    </div>
                  </div>
                </div>

                {/* JSON-LD Blocks */}
                <div className="space-y-3 border-t border-border pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-muted-foreground text-xs font-semibold">
                        JSON-LD Structured Data
                      </Label>
                      <p className="text-[11px] text-muted-foreground">
                        Multiple schema.org blocks — generated or custom. Saved
                        as a JSON array.
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={addJsonLdBlock}
                      className="h-8 gap-1 border-accent/40 text-accent hover:bg-accent/10"
                    >
                      <Plus className="size-3.5" /> Add Block
                    </Button>
                  </div>

                  {form.jsonLdBlocks.length === 0 ? (
                    <button
                      type="button"
                      onClick={addJsonLdBlock}
                      className="flex w-full items-center justify-center gap-2 rounded-md border border-dashed border-primary/30 bg-primary/5 px-4 py-6 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
                    >
                      <Braces className="size-4" />
                      Add your first JSON-LD block
                    </button>
                  ) : (
                    <div className="space-y-3">
                      {form.jsonLdBlocks.map((block, idx) => (
                        <div
                          key={idx}
                          className="rounded-md border border-primary/20 bg-muted/20 p-3 space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-accent">
                              <Braces className="size-3" />
                              Block #{idx + 1}
                            </span>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-xs"
                              onClick={() => removeJsonLdBlock(idx)}
                              className="text-destructive hover:bg-destructive/10"
                            >
                              <X className="size-4" />
                            </Button>
                          </div>
                          <textarea
                            rows={10}
                            value={block}
                            onChange={(e) =>
                              updateJsonLdBlock(idx, e.target.value)
                            }
                            spellCheck={false}
                            className="w-full rounded-md border border-input bg-background px-3 py-2 font-mono text-xs leading-5 shadow-xs focus:outline-hidden focus:ring-1 focus:ring-primary"
                          />
                          {block.trim() && (
                            <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
                              <AlertTriangle className="size-3" />
                              Must be valid JSON — invalid blocks are skipped on
                              save.
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>
          </fieldset>

          <SheetFooter className="sticky bottom-0 border-t bg-background px-6 py-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              {readOnly ? "Close" : "Cancel"}
            </Button>
            {!readOnly && (
            <Button type="submit" disabled={isSubmitting} className="min-w-28">
              {isSubmitting ? (
                <>
                  <LoaderCircle className="mr-2 size-4 animate-spin" />
                  Saving...
                </>
              ) : isEdit ? (
                "Save Changes"
              ) : (
                "Create Project"
              )}
            </Button>
            )}
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  )
}
