"use client"

import { useState } from "react"
import { useMutation, useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import type { Doc, Id } from "@/convex/_generated/dataModel"
import { toast } from "sonner"
import {
  Plus,
  Trash2,
  Sparkles,
  Newspaper,
  Globe,
  Share2,
  Image as ImageIcon,
  FileText,
  LoaderCircle,
  Clock,
  User,
  Braces,
  Wand2,
  Plus as PlusIcon,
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

type AppArticle = Doc<"articles">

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

interface PostFormValues {
  title: string
  slug: string
  summary: string
  description: string
  excerpt: string
  readingTime: string
  authorName: string
  categoryId?: Id<"categories">
  status: "draft" | "published" | "archived"
  isFeatured: boolean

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

  // Arrays (without FAQs as requested)
  gallery: GalleryItem[]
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
  noIndex: boolean
  noFollow: boolean
}

const defaultValues: PostFormValues = {
  title: "",
  slug: "",
  summary: "",
  description: "",
  excerpt: "",
  readingTime: "5",
  authorName: "",
  status: "draft",
  isFeatured: false,

  coverImage: "",
  coverImageAlt: "",

  heroTitle: "",
  heroSubtitle: "",
  heroDescription: "",
  heroMediaType: "none",
  heroMediaUrl: "",
  heroMediaAlt: "",
  heroVideoThumbnail: "",
  heroCta: "",
  heroCtaUrl: "",
  heroCtaSecondary: "",
  heroCtaSecondaryUrl: "",

  gallery: [],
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
  noIndex: false,
  noFollow: false,
}

function parseJsonLdBlocks(raw?: string): string[] {
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) return parsed.map((b) => JSON.stringify(b, null, 2))
    return [JSON.stringify(parsed, null, 2)]
  } catch {
    return [raw]
  }
}

function getFormValuesFromPost(post: AppArticle | null): PostFormValues {
  if (!post) return defaultValues
  return {
    title: post.title ?? "",
    slug: post.slug ?? "",
    summary: post.summary ?? "",
    description: post.description ?? "",
    excerpt: post.excerpt ?? "",
    readingTime: post.readingTime ? String(post.readingTime) : "5",
    authorName: post.authorName ?? "",
    categoryId: post.categoryId,
    status: post.status ?? "draft",
    isFeatured: post.isFeatured ?? false,

    coverImage: post.coverImage ?? "",
    coverImageAlt: post.coverImageAlt ?? "",

    heroTitle: post.heroTitle ?? "",
    heroSubtitle: post.heroSubtitle ?? "",
    heroDescription: post.heroDescription ?? "",
    heroMediaType: post.heroMediaType ?? "none",
    heroMediaUrl: post.heroMediaUrl ?? "",
    heroMediaAlt: post.heroMediaAlt ?? "",
    heroVideoThumbnail: post.heroVideoThumbnail ?? "",
    heroCta: post.heroCta ?? "",
    heroCtaUrl: post.heroCtaUrl ?? "",
    heroCtaSecondary: post.heroCtaSecondary ?? "",
    heroCtaSecondaryUrl: post.heroCtaSecondaryUrl ?? "",

    gallery: post.gallery ?? [],
    usefulLinks: post.usefulLinks ?? [],

    metaTitle: post.metaTitle ?? "",
    metaDescription: post.metaDescription ?? "",
    metaImage: post.metaImage ?? "",
    metaImageAlt: post.metaImageAlt ?? "",
    keywords: post.keywords?.join(", ") ?? "",
    canonicalUrl: post.canonicalUrl ?? "",
    ogTitle: post.ogTitle ?? "",
    ogDescription: post.ogDescription ?? "",
    ogImage: post.ogImage ?? "",
    ogType: post.ogType ?? "article",
    twitterCard: post.twitterCard ?? "summary_large_image",
    twitterTitle: post.twitterTitle ?? "",
    twitterDescription: post.twitterDescription ?? "",
    twitterImage: post.twitterImage ?? "",
    structuredDataJson: "",
    noIndex: post.noIndex ?? false,
    noFollow: post.noFollow ?? false,
  }
}

export function PostFormSheet({
  open,
  onOpenChange,
  post,
  readOnly = false,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  post: AppArticle | null
  readOnly?: boolean
}) {
  const isEdit = post !== null
  const createArticle = useMutation(api.articles.create)
  const updateArticle = useMutation(api.articles.update)
  const categories = useQuery(api.categories.list, { type: "article" })
  const siteSettings = useQuery(api.siteSettings.get, {})
  const publishedArticles = useQuery(api.articles.listPublished, { limit: 50 })

  const [prevPost, setPrevPost] = useState<AppArticle | null>(post)
  const [prevOpen, setPrevOpen] = useState(open)

  const [form, setForm] = useState<PostFormValues>(() => getFormValuesFromPost(post))
  const [activeTab, setActiveTab] = useState("general")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [jsonLdBlocks, setJsonLdBlocks] = useState<string[]>(() =>
    parseJsonLdBlocks(post?.structuredDataJson)
  )

  // Sync state when post or open prop changes without useEffect cascading renders
  if (post !== prevPost || open !== prevOpen) {
    setPrevPost(post)
    setPrevOpen(open)
    setForm(getFormValuesFromPost(post))
    setJsonLdBlocks(parseJsonLdBlocks(post?.structuredDataJson))
    setActiveTab("general")
  }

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

  // ── SEO generators ──────────────────────────────────────
  const SITE_URL = "https://joricbuilders.co.ke"

  const stripHtml = (html: string) =>
    html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()

  const absUrl = (url?: string) => {
    if (!url) return undefined
    if (url.startsWith("http")) return url
    return `${SITE_URL}${url.startsWith("/") ? "" : "/"}${url}`
  }

  const keywordList = (): string[] => {
    const manual = form.keywords
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean)
    const title = form.title.trim()
    const generated = [
      title,
      title && `${title} Kenya`,
      title && `${title} Nairobi`,
      "construction news Kenya",
      "building tips",
      "Joric Builders",
    ].filter(Boolean) as string[]
    return [...new Set([...manual, ...generated])]
  }

  const generateSeoFields = () => {
    const keywords = keywordList()
    const title = form.title.trim() || "Article"
    const metaTitle = `${title} | ${keywords.slice(0, 3).join(" | ") || "Joric Builders"}`
    const descSource =
      form.summary.trim() ||
      stripHtml(form.description).split(/(?<=[.!?])\s/)[0] ||
      ""
    const metaDescription = descSource.slice(0, 160)
    const canonical = `${SITE_URL}/articles/${form.slug.trim() || "article"}`
    const image =
      form.ogImage.trim() ||
      form.coverImage.trim() ||
      form.heroMediaUrl.trim() ||
      ""

    setForm((prev) => ({
      ...prev,
      metaTitle,
      metaDescription,
      canonicalUrl: canonical,
      ogTitle: metaTitle,
      ogDescription: metaDescription,
      ogImage: image,
      ogType: "article",
      twitterCard: "summary_large_image",
      twitterTitle: metaTitle,
      twitterDescription: metaDescription,
      twitterImage: image || prev.twitterImage,
      metaImage: image || prev.metaImage,
    }))
    toast.success("SEO fields generated — review and edit before saving")
  }

  type SiteSettingsShape = {
    businessName?: string
    siteName?: string
    website?: string
    url?: string
    logo?: string
    logoUrl?: string
    tagline?: string
    description?: string
    email?: string
    phone?: string
    whatsapp?: string
    address?: string
    facebook?: string
    instagram?: string
    twitter?: string
    x?: string
    linkedin?: string
    youtube?: string
    tiktok?: string
    contactName?: string
  }

  const generateJsonLd = () => {
    const s = siteSettings as SiteSettingsShape | null | undefined
    const siteName = s?.businessName || s?.siteName || "Joric Builders"
    const siteUrl = s?.website || s?.url || SITE_URL
    const logo = absUrl(s?.logo || s?.logoUrl)
    const articleUrl = `${SITE_URL}/articles/${form.slug.trim() || "article"}`
    const keywords = keywordList()
    const plainDesc = stripHtml(form.description) || form.summary
    const image = absUrl(
      form.ogImage || form.coverImage || form.heroMediaUrl || logo
    )
    const categoryName = categories?.find(
      (c) => c._id === form.categoryId
    )?.name
    const authorName =
      form.authorName.trim() ||
      post?.authorName ||
      s?.contactName ||
      "Joric Builders Team"
    const publishedMs = post?.publishedAt ?? (form.status === "published" ? Date.now() : undefined)

    const org: Record<string, unknown> = {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: siteName,
      url: siteUrl,
    }
    if (logo) org.logo = logo
    if (s?.tagline || s?.description) org.slogan = s.tagline || s.description
    if (s?.email) org.email = s.email
    if (s?.phone || s?.whatsapp) org.telephone = s.phone || s.whatsapp
    if (s?.address) {
      org.address = {
        "@type": "PostalAddress",
        streetAddress: s.address,
        addressLocality: "Nairobi",
        addressCountry: "KE",
      }
    }
    const socials = [
      s?.facebook, s?.instagram, s?.twitter, s?.x,
      s?.linkedin, s?.youtube, s?.tiktok,
    ].filter(Boolean)
    if (socials.length) org.sameAs = socials

    const blocks: Record<string, unknown>[] = [
      org,
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: siteName,
        url: siteUrl,
        publisher: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "Article",
        "@id": `${articleUrl}#article`,
        headline: form.title.trim() || "Untitled Article",
        description: plainDesc.slice(0, 300),
        url: articleUrl,
        mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
        image: image ? [image] : undefined,
        author: {
          "@type": "Person",
          name: authorName,
        },
        publisher: { "@id": `${siteUrl}/#organization` },
        datePublished: publishedMs ? new Date(publishedMs).toISOString() : undefined,
        dateModified: new Date().toISOString(),
        keywords: keywords.join(", "),
        articleSection: categoryName,
        inLanguage: "en-KE",
        isAccessibleForFree: true,
      },
      {
        "@type": "WebPage",
        "@id": articleUrl,
        url: articleUrl,
        name: form.metaTitle || form.title,
        description: form.metaDescription || plainDesc.slice(0, 160),
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${articleUrl}#article` },
        primaryImageOfPage: image ? { "@type": "ImageObject", url: image } : undefined,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Articles", item: `${siteUrl}/articles` },
          { "@type": "ListItem", position: 3, name: form.title || "Article", item: articleUrl },
        ],
      },
    ]

    if (publishedArticles && publishedArticles.length > 0) {
      blocks.push({
        "@type": "ItemList",
        name: "Construction Articles",
        itemListElement: publishedArticles.slice(0, 20).map((a, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: a.title,
          url: `${SITE_URL}/articles/${a.slug}`,
        })),
      })
    }

    setJsonLdBlocks(blocks.map((b) => JSON.stringify(b, null, 2)))
    toast.success(`${blocks.length} JSON-LD blocks generated — review and edit`)
  }

  const updateJsonLdBlock = (idx: number, val: string) =>
    setJsonLdBlocks((prev) => prev.map((b, i) => (i === idx ? val : b)))
  const addJsonLdBlock = () => setJsonLdBlocks((prev) => [...prev, ""])
  const removeJsonLdBlock = (idx: number) =>
    setJsonLdBlocks((prev) => prev.filter((_, i) => i !== idx))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (readOnly) return
    if (!form.title.trim()) {
      toast.error("Article title is required")
      setActiveTab("general")
      return
    }
    if (!form.slug.trim()) {
      toast.error("Article slug is required")
      setActiveTab("general")
      return
    }
    if (!form.summary.trim()) {
      toast.error("Summary is required")
      setActiveTab("general")
      return
    }
    if (!form.description.trim()) {
      toast.error("Detailed article content is required")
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

      const validBlocks = jsonLdBlocks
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
      const structuredDataJson =
        validBlocks.length === 0
          ? form.structuredDataJson.trim() || undefined
          : validBlocks.length === 1
            ? JSON.stringify(validBlocks[0])
            : JSON.stringify(validBlocks)

      const payload = {
        title: form.title.trim(),
        slug: form.slug.trim(),
        summary: form.summary.trim(),
        description: form.description,
        excerpt: form.excerpt.trim() || undefined,
        readingTime: form.readingTime ? Number(form.readingTime) : undefined,
        authorName: form.authorName.trim() || undefined,
        categoryId: form.categoryId || undefined,
        status: form.status,
        isFeatured: form.isFeatured,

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

        gallery: form.gallery.filter((g) => g.mediaUrl.trim().length > 0),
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
        structuredDataJson,
        noIndex: form.noIndex,
        noFollow: form.noFollow,
      }

      if (isEdit && post) {
        await updateArticle({ id: post._id, ...payload })
        toast.success("Article updated successfully")
      } else {
        await createArticle(payload)
        toast.success("Article published successfully")
      }
      onOpenChange(false)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save article")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className={`flex w-full md:w-3/4 md:max-w-[75vw] data-[side=right]:w-full md:data-[side=right]:w-3/4 data-[side=right]:sm:max-w-none md:data-[side=right]:max-w-[75vw] flex-col gap-0 overflow-y-auto p-0 ${readOnly ? "service-form-readonly" : ""}`}
      >
        <SheetHeader className="border-b px-6 py-4">
          <SheetTitle className="text-xl font-bold flex items-center gap-2">
            <Newspaper className="size-5 text-primary" />
            {readOnly ? "View Article" : isEdit ? "Edit Article" : "Write New Article"}
          </SheetTitle>
          <SheetDescription>
            {readOnly
              ? "Article details (read-only)."
              : "Publish construction news, building tips, structural insights, and SEO articles."}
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
                    <Sparkles className="size-3.5" /> Article Body
                  </TabsTrigger>
                  <TabsTrigger value="hero" className="gap-1.5 text-xs">
                    <Newspaper className="size-3.5" /> Hero Header
                  </TabsTrigger>
                  <TabsTrigger value="gallery" className="gap-1.5 text-xs">
                    <ImageIcon className="size-3.5" /> Gallery
                  </TabsTrigger>
                  <TabsTrigger value="links" className="gap-1.5 text-xs">
                    <Globe className="size-3.5" /> Resources & Links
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
                    <Label htmlFor="post-title" className="text-xs font-semibold">
                      Article Title <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="post-title"
                      placeholder="e.g. Modern Concrete Technologies for High-Rise Structures"
                      value={form.title}
                      onChange={handleTitleChange}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="post-slug" className="text-xs font-semibold">
                        URL Slug <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="post-slug"
                        placeholder="modern-concrete-technologies"
                        value={form.slug}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, slug: e.target.value }))
                        }
                        required
                        className="font-mono text-xs"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="post-author" className="text-xs font-semibold">
                        Author Byline
                      </Label>
                      <Input
                        id="post-author"
                        placeholder="e.g. Eng. David Joric"
                        value={form.authorName}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            authorName: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="post-status" className="text-xs font-semibold">
                        Status
                      </Label>
                      <Select
                        value={form.status}
                        onValueChange={(val) => {
                          if (val) setForm((prev) => ({ ...prev, status: val as "draft" | "published" | "archived" }))
                        }}
                      >
                        <SelectTrigger id="post-status">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="draft">Draft</SelectItem>
                          <SelectItem value="published">Published</SelectItem>
                          <SelectItem value="archived">Archived</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="post-category" className="text-xs font-semibold">
                        Category
                      </Label>
                      <Select
                        value={form.categoryId ?? "none"}
                        onValueChange={(val) =>
                          setForm((prev) => ({
                            ...prev,
                            categoryId: val === "none" ? undefined : (val as Id<"categories">),
                          }))
                        }
                      >
                        <SelectTrigger id="post-category">
                          <SelectValue placeholder="Category..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">None</SelectItem>
                          {categories?.map((cat) => (
                            <SelectItem key={cat._id} value={cat._id}>
                              {cat.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="post-reading" className="text-xs font-semibold">
                        Reading Time (Minutes)
                      </Label>
                      <Input
                        id="post-reading"
                        type="number"
                        placeholder="5"
                        value={form.readingTime}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            readingTime: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="post-summary" className="text-xs font-semibold">
                      Summary / Abstract <span className="text-destructive">*</span>
                    </Label>
                    <textarea
                      id="post-summary"
                      rows={3}
                      placeholder="Brief excerpt displayed on blog feeds and article listings..."
                      value={form.summary}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, summary: e.target.value }))
                      }
                      className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs focus:outline-hidden focus:ring-1 focus:ring-ring"
                      required
                    />
                  </div>

                  <div className="flex items-center space-x-2 pt-2">
                    <Checkbox
                      id="post-featured"
                      checked={form.isFeatured}
                      onCheckedChange={(val) =>
                        setForm((prev) => ({ ...prev, isFeatured: !!val }))
                      }
                    />
                    <Label
                      htmlFor="post-featured"
                      className="text-sm font-medium cursor-pointer"
                    >
                      Featured article (pinned to top of news & articles page)
                    </Label>
                  </div>
                </div>
              </TabsContent>

              {/* TAB 2: DETAILED CONTENT (USER-FRIENDLY RICH TEXT) */}
              <TabsContent value="content" className="space-y-4 pt-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs font-semibold">
                      Article Body <span className="text-destructive">*</span>
                    </Label>
                    <span className="text-[11px] text-muted-foreground">
                      Rich text editor with formatting toolbar
                    </span>
                  </div>
                  {readOnly ? (
                    <div
                      className="prose prose-sm dark:prose-invert max-w-none rounded-md border border-input bg-muted/30 p-4"
                      dangerouslySetInnerHTML={{ __html: form.description || "<p class='text-muted-foreground'>No content.</p>" }}
                    />
                  ) : (
                    <RichTextEditor
                      value={form.description}
                      onChange={(html) =>
                        setForm((prev) => ({ ...prev, description: html }))
                      }
                      placeholder="Write your article with headings, quotes, lists, links, and formatted sections..."
                      minHeight="340px"
                    />
                  )}
                </div>
              </TabsContent>

              {/* TAB 3: HERO HEADER */}
              <TabsContent value="hero" className="space-y-4 pt-3">
                <div className="grid gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="postHeroTitle" className="text-xs font-semibold">
                      Hero Headline
                    </Label>
                    <Input
                      id="postHeroTitle"
                      placeholder="Headline displayed on the article header banner"
                      value={form.heroTitle}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, heroTitle: e.target.value }))
                      }
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="postHeroSubtitle" className="text-xs font-semibold">
                      Hero Subtitle / Deck
                    </Label>
                    <Input
                      id="postHeroSubtitle"
                      placeholder="Secondary subhead"
                      value={form.heroSubtitle}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          heroSubtitle: e.target.value,
                        }))
                      }
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="postHeroMediaType" className="text-xs font-semibold">
                        Hero Media Type
                      </Label>
                      <Select
                        value={form.heroMediaType}
                        onValueChange={(val) => {
                          if (val) setForm((prev) => ({ ...prev, heroMediaType: val as "image" | "video" | "none" }))
                        }}
                      >
                        <SelectTrigger id="postHeroMediaType">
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
                      <Label htmlFor="postHeroMediaUrl" className="text-xs font-semibold">
                        Hero Media URL
                      </Label>
                      <Input
                        id="postHeroMediaUrl"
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
                      <Label htmlFor="postHeroCta" className="text-xs font-semibold">
                        Call to Action Button
                      </Label>
                      <Input
                        id="postHeroCta"
                        placeholder="Explore Services"
                        value={form.heroCta}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, heroCta: e.target.value }))
                        }
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="postHeroCtaUrl" className="text-xs font-semibold">
                        Call to Action URL
                      </Label>
                      <Input
                        id="postHeroCtaUrl"
                        placeholder="/services"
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

              {/* TAB 4: GALLERY & COVER */}
              <TabsContent value="gallery" className="space-y-4 pt-3">
                <div className="grid gap-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="postCover" className="text-xs font-semibold">
                        Featured Cover Image URL
                      </Label>
                      <Input
                        id="postCover"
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
                      <Label htmlFor="postCoverAlt" className="text-xs font-semibold">
                        Cover Image Alt Text
                      </Label>
                      <Input
                        id="postCoverAlt"
                        placeholder="Alt text describing image..."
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
                        <Label className="text-xs font-semibold">
                          Article Photo Gallery
                        </Label>
                        <p className="text-[11px] text-muted-foreground">
                          Diagrams, architectural plans, and on-site illustrations.
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={addGalleryItem}
                        className="h-8 gap-1"
                      >
                        <Plus className="size-3.5" /> Add Image
                      </Button>
                    </div>

                    {form.gallery.length === 0 ? (
                      <div className="rounded-md border border-dashed p-4 text-center text-xs text-muted-foreground">
                        No gallery photos added yet.
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        {form.gallery.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex flex-col gap-2 rounded-md border p-3 bg-muted/20"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-medium">
                                Image #{idx + 1}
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
                            <Input
                              placeholder="Image URL (https://...)"
                              value={item.mediaUrl}
                              onChange={(e) =>
                                updateGalleryItem(idx, "mediaUrl", e.target.value)
                              }
                              className="text-xs"
                            />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                              <Input
                                placeholder="Caption..."
                                value={item.caption ?? ""}
                                onChange={(e) =>
                                  updateGalleryItem(idx, "caption", e.target.value)
                                }
                                className="text-xs"
                              />
                              <Input
                                placeholder="Alt text..."
                                value={item.altText ?? ""}
                                onChange={(e) =>
                                  updateGalleryItem(idx, "altText", e.target.value)
                                }
                                className="text-xs"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>

              {/* TAB 5: USEFUL LINKS & BACKLINKS */}
              <TabsContent value="links" className="space-y-4 pt-3">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-xs font-semibold">
                      Useful Links, References & Citations
                    </Label>
                    <p className="text-[11px] text-muted-foreground">
                      Authoritative citations, partner backlinks, and research sources.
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
                          <span className="text-xs font-medium">Link #{idx + 1}</span>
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
                            placeholder="Link label (e.g. American Concrete Institute Specs)"
                            value={link.label}
                            onChange={(e) =>
                              updateUsefulLink(idx, "label", e.target.value)
                            }
                            className="text-xs"
                          />
                          <Input
                            placeholder="URL (https://...)"
                            value={link.url}
                            onChange={(e) =>
                              updateUsefulLink(idx, "url", e.target.value)
                            }
                            className="text-xs"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </TabsContent>

              {/* TAB 6: SEO */}
              <TabsContent value="seo" className="space-y-4 pt-3">
                {/* SEO Assistant */}
                <div className="rounded-lg border border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5 p-4">
                  <div className="flex items-start gap-3">
                    <div className="rounded-md bg-accent/15 p-2">
                      <Wand2 className="size-4 text-accent" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold">SEO Assistant</h4>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        Auto-generate meta titles, descriptions, canonical URLs, social cards and complete JSON-LD structured data from your article content and site settings.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Button
                          type="button"
                          size="sm"
                          onClick={generateSeoFields}
                          className="gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90"
                        >
                          <Wand2 className="size-3.5" /> Generate SEO Fields
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={generateJsonLd}
                          className="gap-1.5 border-accent/40 text-accent hover:bg-accent/10"
                        >
                          <Braces className="size-3.5" /> Generate JSON-LD
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid gap-3">
                  {/* Meta Title */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="postMetaTitle" className="text-xs font-semibold text-muted-foreground">
                        Meta Title
                      </Label>
                      <span className={`text-[11px] ${form.metaTitle.length > 60 ? "font-semibold text-destructive" : "text-muted-foreground"}`}>
                        {form.metaTitle.length}/60{form.metaTitle.length > 60 ? ` — +${form.metaTitle.length - 60} over limit` : ""}
                      </span>
                    </div>
                    <Input
                      id="postMetaTitle"
                      placeholder="e.g. Modern Concrete Technologies | Joric Builders Insights"
                      value={form.metaTitle}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, metaTitle: e.target.value }))
                      }
                      className="text-sm"
                    />
                  </div>

                  {/* Meta Description */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="postMetaDesc" className="text-xs font-semibold text-muted-foreground">
                        Meta Description
                      </Label>
                      <span className={`text-[11px] ${form.metaDescription.length > 160 ? "font-semibold text-destructive" : "text-muted-foreground"}`}>
                        {form.metaDescription.length}/160{form.metaDescription.length > 160 ? ` — +${form.metaDescription.length - 160} over limit` : ""}
                      </span>
                    </div>
                    <textarea
                      id="postMetaDesc"
                      rows={2}
                      placeholder="Snippet appearing in search engine result pages..."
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
                      <Label htmlFor="postMetaImg" className="text-xs font-semibold text-muted-foreground">
                        Social Share / Meta Image URL
                      </Label>
                      <Input
                        id="postMetaImg"
                        placeholder="https://..."
                        value={form.metaImage}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, metaImage: e.target.value }))
                        }
                        className="text-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="postKeywords" className="text-xs font-semibold text-muted-foreground">
                          Keywords
                        </Label>
                        <span className="text-[11px] text-muted-foreground">
                          {keywordList().length} total (incl. generated)
                        </span>
                      </div>
                      <Input
                        id="postKeywords"
                        placeholder="construction insights, structural engineering, concrete tech"
                        value={form.keywords}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, keywords: e.target.value }))
                        }
                        className="text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="postOgTitle" className="text-xs font-semibold text-muted-foreground">
                        OpenGraph Title
                      </Label>
                      <Input
                        id="postOgTitle"
                        placeholder="OG title for social sharing"
                        value={form.ogTitle}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, ogTitle: e.target.value }))
                        }
                        className="text-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="postOgDesc" className="text-xs font-semibold text-muted-foreground">
                        OpenGraph Description
                      </Label>
                      <Input
                        id="postOgDesc"
                        placeholder="OG description for social sharing"
                        value={form.ogDescription}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, ogDescription: e.target.value }))
                        }
                        className="text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="postOgImg" className="text-xs font-semibold text-muted-foreground">
                        OpenGraph Image URL
                      </Label>
                      <Input
                        id="postOgImg"
                        placeholder="https://..."
                        value={form.ogImage}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, ogImage: e.target.value }))
                        }
                        className="text-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="postOgType" className="text-xs font-semibold text-muted-foreground">
                        OpenGraph Type
                      </Label>
                      <Input
                        id="postOgType"
                        placeholder="article"
                        value={form.ogType}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, ogType: e.target.value }))
                        }
                        className="text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="postTwCard" className="text-xs font-semibold text-muted-foreground">
                        Twitter Card
                      </Label>
                      <Input
                        id="postTwCard"
                        placeholder="summary_large_image"
                        value={form.twitterCard}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, twitterCard: e.target.value }))
                        }
                        className="text-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="postTwTitle" className="text-xs font-semibold text-muted-foreground">
                        Twitter Title
                      </Label>
                      <Input
                        id="postTwTitle"
                        placeholder="Twitter card title"
                        value={form.twitterTitle}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, twitterTitle: e.target.value }))
                        }
                        className="text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="postTwDesc" className="text-xs font-semibold text-muted-foreground">
                        Twitter Description
                      </Label>
                      <Input
                        id="postTwDesc"
                        placeholder="Twitter card description"
                        value={form.twitterDescription}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, twitterDescription: e.target.value }))
                        }
                        className="text-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="postTwImg" className="text-xs font-semibold text-muted-foreground">
                        Twitter Image URL
                      </Label>
                      <Input
                        id="postTwImg"
                        placeholder="https://..."
                        value={form.twitterImage}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, twitterImage: e.target.value }))
                        }
                        className="text-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="postCanonical" className="text-xs font-semibold text-muted-foreground">
                      Canonical URL
                    </Label>
                    <Input
                      id="postCanonical"
                      placeholder="https://joricbuilders.co.ke/articles/..."
                      value={form.canonicalUrl}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          canonicalUrl: e.target.value,
                        }))
                      }
                      className="text-sm"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-6 pt-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="postNoIndex"
                        checked={form.noIndex}
                        onCheckedChange={(val) =>
                          setForm((prev) => ({ ...prev, noIndex: !!val }))
                        }
                      />
                      <Label htmlFor="postNoIndex" className="text-xs cursor-pointer text-muted-foreground">
                        No Index (exclude from Google)
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="postNoFollow"
                        checked={form.noFollow}
                        onCheckedChange={(val) =>
                          setForm((prev) => ({ ...prev, noFollow: !!val }))
                        }
                      />
                      <Label htmlFor="postNoFollow" className="text-xs cursor-pointer text-muted-foreground">
                        No Follow
                      </Label>
                    </div>
                  </div>
                </div>

                {/* JSON-LD blocks */}
                <div className="space-y-3 border-t border-primary/10 pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="flex items-center gap-1.5 text-sm font-semibold">
                        <Braces className="size-4 text-primary" /> Structured Data (JSON-LD)
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        {jsonLdBlocks.length} block{jsonLdBlocks.length === 1 ? "" : "s"} — saved as a JSON array
                      </p>
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={addJsonLdBlock}
                      className="gap-1.5 border-accent/40 text-accent hover:bg-accent/10"
                    >
                      <PlusIcon className="size-3.5" /> Add Block
                    </Button>
                  </div>

                  {jsonLdBlocks.length === 0 ? (
                    <button
                      type="button"
                      onClick={addJsonLdBlock}
                      className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-primary/30 bg-primary/5 px-4 py-6 text-sm text-muted-foreground transition-colors hover:bg-primary/10 hover:text-foreground"
                    >
                      <PlusIcon className="size-4" /> Add a JSON-LD block
                    </button>
                  ) : (
                    jsonLdBlocks.map((block, idx) => (
                      <div
                        key={idx}
                        className="space-y-1.5 rounded-lg border border-primary/15 bg-card p-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                            <Braces className="size-3" /> Block #{idx + 1}
                          </span>
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            onClick={() => removeJsonLdBlock(idx)}
                            className="h-7 gap-1 px-2 text-xs text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="size-3.5" /> Remove
                          </Button>
                        </div>
                        <textarea
                          rows={10}
                          value={block}
                          onChange={(e) => updateJsonLdBlock(idx, e.target.value)}
                          placeholder='{"@context": "https://schema.org", "@type": "Article", ...}'
                          className="w-full rounded-md border border-input bg-muted/30 px-3 py-2 font-mono text-xs leading-relaxed focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                      </div>
                    ))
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
                  "Publish Article"
                )}
              </Button>
            )}
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  )
}
