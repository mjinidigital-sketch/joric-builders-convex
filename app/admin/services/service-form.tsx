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
  Layers,
  HelpCircle,
  Globe,
  Share2,
  Image as ImageIcon,
  FileText,
  DollarSign,
  LoaderCircle,
  ExternalLink,
  Braces,
  Wand2,
  BookPlus,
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

type AppService = Doc<"services">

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

type FeatureItem = {
  title: string
  description?: string
  iconUrl?: string
  sortOrder?: number
}

interface ServiceFormValues {
  title: string
  slug: string
  summary: string
  description: string
  excerpt: string
  categoryId?: Id<"categories">
  status: "draft" | "published" | "archived"
  isFeatured: boolean
  sortOrder: number
  coverImage: string
  coverImageAlt: string
  iconUrl: string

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

  // Pricing & CTA
  startingPrice: string
  currency: string
  pricingNote: string
  ctaText: string
  ctaUrl: string

  // Dynamic arrays
  features: FeatureItem[]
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
  jsonLdBlocks: string[]
  noIndex: boolean
  noFollow: boolean
}

const SITE_URL = "https://joricbuilders.co.ke";
const SITE_NAME = "Joric Builders";

function parseJsonLdBlocks(raw?: string): string[] {
  if (!raw?.trim()) return [];
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.map((item) => JSON.stringify(item, null, 2));
    }
    return [JSON.stringify(parsed, null, 2)];
  } catch {
    return [raw];
  }
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

const defaultValues: ServiceFormValues = {
  title: "",
  slug: "",
  summary: "",
  description: "",
  excerpt: "",
  status: "draft",
  isFeatured: false,
  sortOrder: 0,
  coverImage: "",
  coverImageAlt: "",
  iconUrl: "",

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

  startingPrice: "",
  currency: "USD",
  pricingNote: "",
  ctaText: "Get a Quote",
  ctaUrl: "/contact",

  features: [],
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
  ogType: "website",
  twitterCard: "summary_large_image",
  twitterTitle: "",
  twitterDescription: "",
  twitterImage: "",
  jsonLdBlocks: [],
  noIndex: false,
  noFollow: false,
}

export function ServiceFormSheet({
  open,
  onOpenChange,
  service,
  readOnly = false,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  service: AppService | null
  readOnly?: boolean
}) {
  const isEdit = service !== null
  const createService = useMutation(api.services.create)
  const updateService = useMutation(api.services.update)
  const categories = useQuery(api.categories.list, { type: "service" })
  const siteSettings = useQuery(api.siteSettings.get, {});
  const allServices = useQuery(api.services.list);

  const [form, setForm] = useState<ServiceFormValues>(defaultValues)
  const [activeTab, setActiveTab] = useState("general")
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (service) {
      setForm({
        title: service.title ?? "",
        slug: service.slug ?? "",
        summary: service.summary ?? "",
        description: service.description ?? "",
        excerpt: service.excerpt ?? "",
        categoryId: service.categoryId,
        status: service.status ?? "draft",
        isFeatured: service.isFeatured ?? false,
        sortOrder: service.sortOrder ?? 0,
        coverImage: service.coverImage ?? "",
        coverImageAlt: service.coverImageAlt ?? "",
        iconUrl: service.iconUrl ?? "",

        heroTitle: service.heroTitle ?? "",
        heroSubtitle: service.heroSubtitle ?? "",
        heroDescription: service.heroDescription ?? "",
        heroMediaType: service.heroMediaType ?? "none",
        heroMediaUrl: service.heroMediaUrl ?? "",
        heroMediaAlt: service.heroMediaAlt ?? "",
        heroVideoThumbnail: service.heroVideoThumbnail ?? "",
        heroCta: service.heroCta ?? "",
        heroCtaUrl: service.heroCtaUrl ?? "",
        heroCtaSecondary: service.heroCtaSecondary ?? "",
        heroCtaSecondaryUrl: service.heroCtaSecondaryUrl ?? "",

        startingPrice: service.startingPrice ? String(service.startingPrice) : "",
        currency: service.currency ?? "USD",
        pricingNote: service.pricingNote ?? "",
        ctaText: service.ctaText ?? "",
        ctaUrl: service.ctaUrl ?? "",

        features: service.features ?? [],
        gallery: service.gallery ?? [],
        faqs: service.faqs ?? [],
        usefulLinks: service.usefulLinks ?? [],

        metaTitle: service.metaTitle ?? "",
        metaDescription: service.metaDescription ?? "",
        metaImage: service.metaImage ?? "",
        metaImageAlt: service.metaImageAlt ?? "",
        keywords: service.keywords?.join(", ") ?? "",
        canonicalUrl: service.canonicalUrl ?? "",
        ogTitle: service.ogTitle ?? "",
        ogDescription: service.ogDescription ?? "",
        ogImage: service.ogImage ?? "",
        ogType: service.ogType ?? "website",
        twitterCard: service.twitterCard ?? "summary_large_image",
        twitterTitle: service.twitterTitle ?? "",
        twitterDescription: service.twitterDescription ?? "",
        twitterImage: service.twitterImage ?? "",
        jsonLdBlocks: parseJsonLdBlocks(service.structuredDataJson),
        noIndex: service.noIndex ?? false,
        noFollow: service.noFollow ?? false,
      })
    } else {
      setForm(defaultValues)
    }
    setActiveTab("general")
  }, [service, open])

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

  // Feature helpers
  const addFeature = () => {
    setForm((prev) => ({
      ...prev,
      features: [...prev.features, { title: "", description: "" }],
    }))
  }
  const removeFeature = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== idx),
    }))
  }
  const updateFeature = (idx: number, field: keyof FeatureItem, val: string) => {
    setForm((prev) => ({
      ...prev,
      features: prev.features.map((item, i) =>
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
      jsonLdBlocks: [...prev.jsonLdBlocks, ""],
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

  const truncate = (text: string, max: number) =>
    text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;

  const getKeywordList = (): string[] => {
    const title = form.title.trim() || "Service";
    const existing = form.keywords
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean);
    const generated = [
      title,
      `${title} Kenya`,
      `${title} Nairobi`,
      `${title.toLowerCase()} services`,
      "construction services Kenya",
      "construction services Nairobi",
      SITE_NAME,
    ];
    return Array.from(new Set([...existing, ...generated]));
  };

  // Generate all SEO meta fields from current form content.
  // Nothing is truncated — over-limit fields are flagged by the live counters below.
  const generateSeoFields = () => {
    const title = form.title.trim() || "Our Services";
    const slug = form.slug.trim();

    const keywordsList = getKeywordList().filter(
      (k) => k.toLowerCase() !== title.toLowerCase()
    );
    const keywords = getKeywordList().join(", ");

    // Meta title: service title + up to 3 keywords (no cutting — counter flags overflow)
    const metaTitle = [title, ...keywordsList.slice(0, 3)].join(" | ");

    // Meta description: prefer the concise summary, else first sentence of the description
    const stripped = stripHtml(form.description);
    const firstSentence = stripped.split(/(?<=[.!?])\s/)[0] ?? stripped;
    const metaDescription =
      form.summary.trim() ||
      firstSentence ||
      `${title} services by ${SITE_NAME}.`;

    const canonicalUrl = slug ? `${SITE_URL}/services/${slug}` : "";
    const ogImage = form.coverImage.trim() || form.metaImage.trim();

    setForm((prev) => ({
      ...prev,
      metaTitle,
      metaDescription,
      keywords,
      canonicalUrl,
      ogTitle: metaTitle,
      ogDescription: metaDescription,
      ogImage,
      ogType: "website",
      twitterCard: "summary_large_image",
      twitterTitle: metaTitle,
      twitterDescription: metaDescription,
      twitterImage: ogImage,
    }));
    toast.success("SEO fields generated — review and edit as needed");
  };

  // Generate a complete JSON-LD set: Organization, WebSite, Service, WebPage,
  // ItemList (all services), FAQPage and BreadcrumbList — using siteSettings
  // for company/contact/social details.
  const generateJsonLd = () => {
    const s = siteSettings as any;
    const companyName = s?.siteName?.trim() || SITE_NAME;
    const companyTagline = s?.siteTagline?.trim() || "";
    const companyDescription =
      s?.siteDescription?.trim() || "Construction and architectural services.";
    const rawLogo = s?.logoUrl?.trim() || "/logo.png";
    const logoUrl = rawLogo.startsWith("http")
      ? rawLogo
      : `${SITE_URL}${rawLogo.startsWith("/") ? "" : "/"}${rawLogo}`;

    // Parse "street, city, country" style address into PostalAddress parts
    const rawAddress = s?.address?.trim() || "";
    const nairobiIdx = rawAddress.indexOf("Nairobi");
    const streetAddress =
      nairobiIdx > 0
        ? rawAddress.slice(0, nairobiIdx).replace(/,\s*$/, "")
        : rawAddress;

    const sameAs = [
      s?.facebook,
      s?.instagram,
      s?.twitter,
      s?.linkedin,
      s?.youtube,
      s?.tiktok,
    ]
      .map((u) => u?.trim())
      .filter((u): u is string => Boolean(u));

    const orgId = `${SITE_URL}/#organization`;
    const websiteId = `${SITE_URL}/#website`;

    const blocks: Record<string, unknown>[] = [];

    // 1. Organization — company identity, contact, socials from siteSettings
    const organization: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": orgId,
      name: companyName,
      url: SITE_URL,
      logo: logoUrl,
      description: companyDescription,
      email: s?.email?.trim() || undefined,
      telephone: s?.phone?.trim() || s?.whatsapp?.trim() || undefined,
      address: {
        "@type": "PostalAddress",
        streetAddress: streetAddress || undefined,
        addressLocality: "Nairobi",
        addressCountry: "KE",
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: s?.phone?.trim() || s?.whatsapp?.trim() || undefined,
          email: s?.email?.trim() || undefined,
          contactType: "customer service",
          areaServed: "KE",
          availableLanguage: ["en", "sw"],
        },
      ],
    };
    if (companyTagline) organization.slogan = companyTagline;
    if (sameAs.length > 0) organization.sameAs = sameAs;
    if (s?.taxId) organization.taxID = s.taxId;
    if (s?.businessRegistration)
      organization.identifier = s.businessRegistration;
    if (s?.licenseNumber) organization.licenseNumber = s.licenseNumber;
    blocks.push(organization);

    // 2. WebSite — site identity with publisher reference
    blocks.push({
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": websiteId,
      name: companyName,
      url: SITE_URL,
      description: companyDescription,
      publisher: { "@id": orgId },
    });

    // 3. Service schema — this service's details, locations & keywords
    const title = form.title.trim() || "Service";
    const slug = form.slug.trim();
    const pageUrl = slug ? `${SITE_URL}/services/${slug}` : SITE_URL;
    const description =
      truncate(stripHtml(form.description), 600) ||
      form.summary.trim() ||
      title;
    const image = form.coverImage.trim() || undefined;
    const keywordsList = getKeywordList();

    const serviceSchema: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: title,
      description,
      url: pageUrl,
      mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
      serviceType: title,
      keywords: keywordsList,
      provider: { "@id": orgId },
      areaServed: [
        { "@type": "Country", name: "Kenya" },
        { "@type": "City", name: "Nairobi" },
        { "@type": "AdministrativeArea", name: "East Africa" },
      ],
    };
    if (image) serviceSchema.image = [image];
    if (form.startingPrice) {
      serviceSchema.offers = {
        "@type": "Offer",
        priceCurrency: form.currency.trim() || s?.defaultCurrency || "KES",
        price: Number(form.startingPrice),
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: form.currency.trim() || s?.defaultCurrency || "KES",
          minPrice: Number(form.startingPrice),
          description: form.pricingNote.trim() || "Starting price",
        },
      };
    }
    blocks.push(serviceSchema);

    // 4. WebPage schema
    blocks.push({
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      name: form.metaTitle.trim() || title,
      description:
        form.metaDescription.trim() ||
        form.summary.trim() ||
        description,
      url: pageUrl,
      isPartOf: { "@id": websiteId },
      about: { "@id": `${pageUrl}#service` },
      primaryImageOfPage: image ? { "@type": "ImageObject", url: image } : undefined,
    });

    // 5. ItemList — all published services from the services table
    const publishedServices = (allServices ?? []).filter(
      (svc) => svc.status === "published"
    );
    if (publishedServices.length > 0) {
      blocks.push({
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: `${companyName} Services`,
        url: `${SITE_URL}/services`,
        numberOfItems: publishedServices.length,
        itemListElement: publishedServices.map((svc, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: svc.title,
          url: `${SITE_URL}/services/${svc.slug}`,
        })),
      });
    }

    // 6. FAQPage schema (if FAQs exist)
    const validFaqs = form.faqs.filter(
      (f) => f.question.trim() && f.answer.trim()
    );
    if (validFaqs.length > 0) {
      blocks.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: validFaqs.map((f) => ({
          "@type": "Question",
          name: f.question.trim(),
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer.trim(),
          },
        })),
      });
    }

    // 7. BreadcrumbList schema
    blocks.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: `${SITE_URL}/services`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: title,
          item: pageUrl,
        },
      ],
    });

    setForm((prev) => ({
      ...prev,
      jsonLdBlocks: blocks.map((b) => JSON.stringify(b, null, 2)),
    }));
    toast.success(
      `Generated ${blocks.length} JSON-LD blocks — review and edit as needed`
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (readOnly) return
    if (!form.title.trim()) {
      toast.error("Service title is required")
      setActiveTab("general")
      return
    }
    if (!form.slug.trim()) {
      toast.error("Service slug is required")
      setActiveTab("general")
      return
    }
    if (!form.summary.trim()) {
      toast.error("Short summary is required")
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
        categoryId: form.categoryId || undefined,
        status: form.status,
        isFeatured: form.isFeatured,
        sortOrder: form.sortOrder ? Number(form.sortOrder) : 0,
        coverImage: form.coverImage.trim() || undefined,
        coverImageAlt: form.coverImageAlt.trim() || undefined,
        iconUrl: form.iconUrl.trim() || undefined,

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

        startingPrice: form.startingPrice ? Number(form.startingPrice) : undefined,
        currency: form.currency.trim() || undefined,
        pricingNote: form.pricingNote.trim() || undefined,
        ctaText: form.ctaText.trim() || undefined,
        ctaUrl: form.ctaUrl.trim() || undefined,

        features: form.features.filter((f) => f.title.trim().length > 0),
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
        structuredDataJson: (() => {
          const blocks = form.jsonLdBlocks.map((b) => b.trim()).filter(Boolean);
          if (blocks.length === 0) return undefined;
          try {
            const parsed = blocks.map((b) => JSON.parse(b));
            return JSON.stringify(parsed.length === 1 ? parsed[0] : parsed);
          } catch {
            return blocks.join("\n");
          }
        })(),
        noIndex: form.noIndex,
        noFollow: form.noFollow,
      }

      if (isEdit && service) {
        await updateService({ id: service._id, ...payload })
        toast.success("Service updated successfully")
      } else {
        await createService(payload)
        toast.success("Service created successfully")
      }
      onOpenChange(false)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save service")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="bg-background flex w-full flex-col gap-0 overflow-y-auto p-0 data-[side=right]:sm:max-w-none md:w-3/4 md:data-[side=right]:max-w-[75vw]"
      >
        <SheetHeader className="border-b px-6 py-4">
          <SheetTitle className="text-xl font-bold flex items-center gap-2">
            <Layers className="size-5 text-primary" />
            {readOnly ? "View Service" : isEdit ? "Edit Service" : "Add New Service"}
          </SheetTitle>
          <SheetDescription>
            {readOnly
              ? "Review service details, content, hero, gallery, FAQs, links, and SEO."
              : "Configure service details, rich content, hero section, gallery, FAQs, and SEO."}
          </SheetDescription>
        </SheetHeader>

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col justify-between">
          <div className="p-6">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              {/* Tab navigation */}
              <div className="overflow-x-auto no-scrollbar pb-2">
                <TabsList className="inline-flex w-full justify-start gap-1 p-1 bg-card cursor-pointer">
                  <TabsTrigger value="general" className="gap-1.5 text-xs cursor-pointer" >
                    <FileText className="size-4.5 text-accent" /> General
                  </TabsTrigger>
                  <TabsTrigger value="content" className="gap-1.5 text-xs cursor-pointer">
                    <BookPlus className="size-4.5 text-accent" /> Detailed Content
                  </TabsTrigger>
                  <TabsTrigger value="hero" className="gap-1.5 text-xs cursor-pointer">
                    <Layers className="size-4.5 text-accent " /> Hero Section
                  </TabsTrigger>
                  <TabsTrigger value="gallery" className="gap-1.5 text-xs cursor-pointer">
                    <ImageIcon className="size-4.5 text-accent " /> Gallery
                  </TabsTrigger>
                  <TabsTrigger value="faqs" className="gap-1.5 text-xs cursor-pointer">
                    <HelpCircle className="size-4.5 text-accent" /> FAQs
                  </TabsTrigger>
                  <TabsTrigger value="links" className="gap-1.5 text-xs cursor-pointer">
                    <Globe className="size-4.5 text-accent" /> Links
                  </TabsTrigger>
                  <TabsTrigger value="seo" className="gap-1.5 text-xs cursor-pointer">
                    <Share2 className="size-4.5 text-accent" /> SEO
                  </TabsTrigger>
                </TabsList>
              </div>

              <fieldset
                disabled={readOnly}
                className={`m-0 min-w-0 border-0 p-0 ${readOnly ? "service-form-readonly" : ""}`}
              >
              {/* TAB 1: GENERAL */}
              <TabsContent value="general" className="space-y-4 pt-3">
                <div className="grid gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="title" className="text-xs font-semibold text-muted-foreground">
                      Service Title <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="title"
                      placeholder="e.g. Commercial Building Construction"
                      value={form.title}
                      onChange={handleTitleChange}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="slug" className="text-xs font-semibold text-muted-foreground">
                        URL Slug <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="slug"
                        placeholder="commercial-building-construction"
                        value={form.slug}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, slug: e.target.value }))
                        }
                        required
                        className="font-mono text-xs"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="status" className="text-xs font-semibold text-muted-foreground">
                        Publication Status
                      </Label>
                      <Select
                        value={form.status}
                        onValueChange={(val) => {
                          if (val) setForm((prev) => ({ ...prev, status: val as "draft" | "published" | "archived" }))
                        }}
                      >
                        <SelectTrigger id="status">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="draft">Draft (Private)</SelectItem>
                          <SelectItem value="published">Published (Live)</SelectItem>
                          <SelectItem value="archived">Archived</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="summary" className="text-xs font-semibold text-muted-foreground">
                      Short Summary / Elevator Pitch <span className="text-destructive">*</span>
                    </Label>
                    <textarea
                      id="summary"
                      rows={3}
                      placeholder="High-level overview of this construction service for cards and previews..."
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
                      <Label htmlFor="category" className="text-xs font-semibold text-muted-foreground">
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
                        <SelectTrigger id="category">
                          <SelectValue placeholder="Select category..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">None / Uncategorized</SelectItem>
                          {categories?.map((cat) => (
                            <SelectItem key={cat._id} value={cat._id}>
                              {cat.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="sortOrder" className="text-xs font-semibold text-muted-foreground">
                        Display Sort Order
                      </Label>
                      <Input
                        id="sortOrder"
                        type="number"
                        value={form.sortOrder}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            sortOrder: Number(e.target.value),
                          }))
                        }
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="startingPrice" className="text-xs font-semibold text-muted-foreground">
                        Starting Price
                      </Label>
                      <Input
                        id="startingPrice"
                        type="number"
                        placeholder="e.g. 5000"
                        value={form.startingPrice}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            startingPrice: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="currency" className="text-xs font-semibold text-muted-foreground">
                        Currency
                      </Label>
                      <Input
                        id="currency"
                        placeholder="USD"
                        value={form.currency}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, currency: e.target.value }))
                        }
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="pricingNote" className="text-xs font-semibold text-muted-foreground">
                        Pricing Note
                      </Label>
                      <Input
                        id="pricingNote"
                        placeholder="e.g. per sq. meter"
                        value={form.pricingNote}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            pricingNote: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="ctaText" className="text-xs font-semibold text-muted-foreground">
                        Call to Action Text
                      </Label>
                      <Input
                        id="ctaText"
                        placeholder="Get an Estimate"
                        value={form.ctaText}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, ctaText: e.target.value }))
                        }
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="ctaUrl" className="text-xs font-semibold text-muted-foreground">
                        Call to Action URL
                      </Label>
                      <Input
                        id="ctaUrl"
                        placeholder="/contact?service=commercial"
                        value={form.ctaUrl}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, ctaUrl: e.target.value }))
                        }
                      />
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 pt-2">
                    <Checkbox
                      id="isFeatured"
                      checked={form.isFeatured}
                      onCheckedChange={(val) =>
                        setForm((prev) => ({ ...prev, isFeatured: !!val }))
                      }
                    />
                    <Label
                      htmlFor="isFeatured"
                      className="text-sm font-medium cursor-pointer"
                    >
                      Featured service (showcase prominently on homepage and top banners)
                    </Label>
                  </div>
                </div>
              </TabsContent>

              {/* TAB 2: DETAILED CONTENT (RICH TEXT + FEATURES) */}
              <TabsContent value="content" className="space-y-4 pt-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs font-semibold text-muted-foreground">
                      Detailed Service Description <span className="text-destructive">*</span>
                    </Label>
                    <span className="text-[11px] text-muted-foreground">
                      WYSIWYG Rich Text Editor
                    </span>
                  </div>
                  {readOnly ? (
                    <div
                      className="prose prose-sm dark:prose-invert max-w-none rounded-md border bg-muted/20 p-3 min-h-[280px]"
                      dangerouslySetInnerHTML={{ __html: form.description }}
                    />
                  ) : (
                    <RichTextEditor
                      value={form.description}
                      onChange={(html) =>
                        setForm((prev) => ({ ...prev, description: html }))
                      }
                      placeholder="Provide full in-depth details of this service, scope of work, technical specifications, process and methodologies..."
                      minHeight="280px"
                    />
                  )}
                </div>

                <div className="space-y-3 pt-3 border-t">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-xs font-semibold text-muted-foreground">
                        Key Features & Benefits
                      </Label>
                      <p className="text-[11px] text-muted-foreground">
                        Bullet highlights displayed on the service page.
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={addFeature}
                      className="h-8 gap-1"
                    >
                      <Plus className="size-3.5" /> Add Feature
                    </Button>
                  </div>

                  {form.features.length === 0 ? (
                    <div className="rounded-md border border-dashed p-4 text-center text-xs text-muted-foreground">
                      No key features added yet. Click &quot;Add Feature&quot; to highlight specifics.
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {form.features.map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 rounded-md border p-2.5 bg-muted/20"
                        >
                          <div className="grid flex-1 gap-2 sm:grid-cols-2">
                            <Input
                              placeholder="Feature title (e.g. LEED Certified Materials)"
                              value={feature.title}
                              onChange={(e) =>
                                updateFeature(idx, "title", e.target.value)
                              }
                              className="text-sm"
                            />
                            <Input
                              placeholder="Short description..."
                              value={feature.description ?? ""}
                              onChange={(e) =>
                                updateFeature(idx, "description", e.target.value)
                              }
                              className="text-sm"
                            />
                          </div>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-xs"
                            onClick={() => removeFeature(idx)}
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
                <div className="rounded-md bg-muted/40 p-3 border text-xs text-muted-foreground">
                  The Hero section configures the full-width banner at the top of the public service landing page.
                </div>

                <div className="grid gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="heroTitle" className="text-xs font-semibold text-muted-foreground">
                      Hero Headline / Title
                    </Label>
                    <Input
                      id="heroTitle"
                      placeholder="e.g. World-Class Commercial Construction"
                      value={form.heroTitle}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, heroTitle: e.target.value }))
                      }
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="heroSubtitle" className="text-xs font-semibold text-muted-foreground">
                      Hero Subtitle / Tagline
                    </Label>
                    <Input
                      id="heroSubtitle"
                      placeholder="Built with engineering precision and sustainable practices"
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
                    <Label htmlFor="heroDescription" className="text-xs font-semibold text-muted-foreground">
                      Hero Description Paragraph
                    </Label>
                    <textarea
                      id="heroDescription"
                      rows={2}
                      placeholder="Brief paragraph appearing directly under hero headline..."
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
                      <Label htmlFor="heroMediaType" className="text-xs font-semibold text-muted-foreground">
                        Hero Media Type
                      </Label>
                      <Select
                        value={form.heroMediaType}
                        onValueChange={(val) => {
                          if (val) setForm((prev) => ({ ...prev, heroMediaType: val as "image" | "video" | "none" }))
                        }}
                      >
                        <SelectTrigger id="heroMediaType">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">None / Background Color</SelectItem>
                          <SelectItem value="image">Hero Image</SelectItem>
                          <SelectItem value="video">Hero Video</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="heroMediaUrl" className="text-xs font-semibold text-muted-foreground">
                        Hero Media URL
                      </Label>
                      <Input
                        id="heroMediaUrl"
                        placeholder="https://images.unsplash.com/... or storage URL"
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
                      <Label htmlFor="heroCta" className="text-xs font-semibold text-muted-foreground">
                        Primary CTA Button
                      </Label>
                      <Input
                        id="heroCta"
                        placeholder="Request Consultation"
                        value={form.heroCta}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, heroCta: e.target.value }))
                        }
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="heroCtaUrl" className="text-xs font-semibold text-muted-foreground">
                        Primary CTA Link
                      </Label>
                      <Input
                        id="heroCtaUrl"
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

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="heroCtaSecondary" className="text-xs font-semibold text-muted-foreground">
                        Secondary CTA Button
                      </Label>
                      <Input
                        id="heroCtaSecondary"
                        placeholder="Explore Projects"
                        value={form.heroCtaSecondary}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            heroCtaSecondary: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="heroCtaSecondaryUrl" className="text-xs font-semibold text-muted-foreground">
                        Secondary CTA Link
                      </Label>
                      <Input
                        id="heroCtaSecondaryUrl"
                        placeholder="/projects"
                        value={form.heroCtaSecondaryUrl}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            heroCtaSecondaryUrl: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* TAB 4: GALLERY & MEDIA */}
              <TabsContent value="gallery" className="space-y-4 pt-3">
                <div className="grid gap-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="coverImage" className="text-xs font-semibold text-muted-foreground">
                        Cover Image URL
                      </Label>
                      <Input
                        id="coverImage"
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
                      <Label htmlFor="coverImageAlt" className="text-xs font-semibold text-muted-foreground">
                        Cover Image Alt Text
                      </Label>
                      <Input
                        id="coverImageAlt"
                        placeholder="Descriptive alt text for SEO"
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

                  <div className="space-y-1.5">
                    <Label htmlFor="iconUrl" className="text-xs font-semibold text-muted-foreground">
                      Service Icon URL or SVG link
                    </Label>
                    <Input
                      id="iconUrl"
                      placeholder="Icon URL for grid listing"
                      value={form.iconUrl}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, iconUrl: e.target.value }))
                      }
                    />
                  </div>

                  <div className="space-y-3 pt-3 border-t">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-xs font-semibold text-muted-foreground">
                          Service Gallery Items
                        </Label>
                        <p className="text-[11px] text-muted-foreground">
                          Images or video embeds showcasing past work for this service.
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={addGalleryItem}
                        className="h-8 gap-1"
                      >
                        <Plus className="size-3.5" /> Add Media
                      </Button>
                    </div>

                    {form.gallery.length === 0 ? (
                      <div className="rounded-md border border-dashed p-4 text-center text-xs text-muted-foreground">
                        No gallery items added yet.
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        {form.gallery.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex flex-col gap-2 rounded-md border p-3 bg-muted/20"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-medium text-muted-foreground">
                                Item #{idx + 1}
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
                                placeholder="Media URL (Image or Video)"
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
                                <SelectTrigger className="text-xs h-8">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="image">Image</SelectItem>
                                  <SelectItem value="video">Video</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                              <Input
                                placeholder="Caption..."
                                value={item.caption ?? ""}
                                onChange={(e) =>
                                  updateGalleryItem(idx, "caption", e.target.value)
                                }
                                className="text-sm"
                              />
                              <Input
                                placeholder="Alt text..."
                                value={item.altText ?? ""}
                                onChange={(e) =>
                                  updateGalleryItem(idx, "altText", e.target.value)
                                }
                                className="text-sm"
                              />
                            </div>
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
                    <Label className="text-xs font-semibold text-muted-foreground">
                      Frequently Asked Questions (FAQs)
                    </Label>
                    <p className="text-[11px] text-muted-foreground">
                      Specific Q&A for this service, also indexed for Google rich snippets.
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
                    No FAQs added. Add questions and answers clients commonly ask.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {form.faqs.map((faq, idx) => (
                      <div
                        key={idx}
                        className="rounded-md border p-3 bg-muted/20 space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <Label className="text-xs font-medium text-muted-foreground">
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
                          placeholder="e.g. How long does a typical project take?"
                          value={faq.question}
                          onChange={(e) =>
                            updateFaq(idx, "question", e.target.value)
                          }
                          className="text-sm font-medium"
                        />
                        <textarea
                          rows={2}
                          placeholder="Detailed answer..."
                          value={faq.answer}
                          onChange={(e) => updateFaq(idx, "answer", e.target.value)}
                          className="w-full rounded-md border border-input bg-transparent px-3 py-1.5 text-sm shadow-xs focus:outline-hidden focus:ring-1 focus:ring-ring"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </TabsContent>

              {/* TAB 6: USEFUL LINKS & RESOURCES (BACKLINKS) */}
              <TabsContent value="links" className="space-y-4 pt-3">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-xs font-semibold text-muted-foreground">
                      Useful Links & Resources (Backlinks)
                    </Label>
                    <p className="text-[11px] text-muted-foreground">
                      External reference links, building code specs, and partner backlinks.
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
                          <span className="text-xs font-medium text-muted-foreground">Link #{idx + 1}</span>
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
                            placeholder="Link label (e.g. City Building Permits)"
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
                        <Input
                          placeholder="Short description or notes..."
                          value={link.description ?? ""}
                          onChange={(e) =>
                            updateUsefulLink(idx, "description", e.target.value)
                          }
                          className="text-sm"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </TabsContent>

              {/* TAB 7: SEO */}
              <TabsContent value="seo" className="space-y-4 pt-3">
                <div className="flex items-start gap-3 rounded-lg border border-primary/15 bg-primary/5 p-3.5">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Share2 className="size-4.5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-foreground">
                      Search & Social Optimization
                    </p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                      Complete SEO details for Google, Bing, Facebook OpenGraph, and X/Twitter cards.
                    </p>
                  </div>
                </div>

                {/* Auto-generation tools */}
                <div className="rounded-lg border border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5 p-3.5 space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 items-center justify-center rounded-md bg-accent/15 text-accent">
                      <Wand2 className="size-3.5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-foreground">SEO Assistant</p>
                      <p className="text-[10px] text-muted-foreground">
                        Auto-fills fields from your title, summary, FAQs and pricing
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      onClick={generateSeoFields}
                      className="h-8 gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      <Wand2 className="size-3.5" /> Generate SEO Fields
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={generateJsonLd}
                      className="h-8 gap-1.5 border-accent/40 text-accent hover:bg-accent/10 hover:text-accent"
                    >
                      <Braces className="size-3.5" /> Generate JSON-LD
                    </Button>
                    <span className="text-[11px] text-muted-foreground">
                      Review and edit anything before saving.
                    </span>
                  </div>
                </div>

                <div className="grid gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="metaTitle" className="text-xs font-semibold text-muted-foreground">
                      Meta Title
                    </Label>
                    <Input
                      id="metaTitle"
                      placeholder="e.g. Commercial Construction Services | Joric Builders"
                      value={form.metaTitle}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, metaTitle: e.target.value }))
                      }
                    />
                    <p
                      className={`text-[10px] ${
                        form.metaTitle.length > 60
                          ? "font-semibold text-destructive"
                          : "text-muted-foreground"
                      }`}
                    >
                      {form.metaTitle.length}/60
                      {form.metaTitle.length > 60 &&
                        ` — ${form.metaTitle.length - 60} over limit`}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="metaDescription" className="text-xs font-semibold text-muted-foreground">
                      Meta Description
                    </Label>
                    <textarea
                      id="metaDescription"
                      rows={2}
                      placeholder="High-converting search engine snippet..."
                      value={form.metaDescription}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          metaDescription: e.target.value,
                        }))
                      }
                      className="w-full rounded-md border border-input bg-transparent px-3 py-1.5 text-sm shadow-xs focus:outline-hidden focus:ring-1 focus:ring-ring"
                    />
                    <p
                      className={`text-[10px] ${
                        form.metaDescription.length > 160
                          ? "font-semibold text-destructive"
                          : "text-muted-foreground"
                      }`}
                    >
                      {form.metaDescription.length}/160
                      {form.metaDescription.length > 160 &&
                        ` — ${form.metaDescription.length - 160} over limit`}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="metaImage" className="text-xs font-semibold text-muted-foreground">
                        Social Share / Meta Image URL
                      </Label>
                      <Input
                        id="metaImage"
                        placeholder="https://..."
                        value={form.metaImage}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, metaImage: e.target.value }))
                        }
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="canonicalUrl" className="text-xs font-semibold text-muted-foreground">
                        Canonical URL
                      </Label>
                      <Input
                        id="canonicalUrl"
                        placeholder="https://joricbuilders.com/services/..."
                        value={form.canonicalUrl}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            canonicalUrl: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="keywords" className="text-xs font-semibold text-muted-foreground">
                      Keywords (comma-separated)
                    </Label>
                    <Input
                      id="keywords"
                      placeholder="commercial construction, general contractor, building design, steel framing"
                      value={form.keywords}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, keywords: e.target.value }))
                      }
                    />
                    <p className="text-[10px] text-muted-foreground">
                      {form.keywords
                        .split(",")
                        .map((k) => k.trim())
                        .filter(Boolean).length}{" "}
                      keywords — also used in the Service JSON-LD schema
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t">
                    <div className="space-y-1.5">
                      <Label htmlFor="ogTitle" className="text-xs font-semibold text-muted-foreground">
                        OpenGraph Title
                      </Label>
                      <Input
                        id="ogTitle"
                        placeholder="OG title for Facebook/LinkedIn"
                        value={form.ogTitle}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, ogTitle: e.target.value }))
                        }
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="twitterTitle" className="text-xs font-semibold text-muted-foreground">
                        Twitter Card Title
                      </Label>
                      <Input
                        id="twitterTitle"
                        placeholder="Twitter title"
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

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="ogDescription" className="text-xs font-semibold text-muted-foreground">
                        OpenGraph Description
                      </Label>
                      <textarea
                        id="ogDescription"
                        rows={2}
                        placeholder="Facebook/LinkedIn share description..."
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
                      <Label htmlFor="twitterDescription" className="text-xs font-semibold text-muted-foreground">
                        Twitter Card Description
                      </Label>
                      <textarea
                        id="twitterDescription"
                        rows={2}
                        placeholder="X/Twitter card description..."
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
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="ogImage" className="text-xs font-semibold text-muted-foreground">
                        OpenGraph Image URL
                      </Label>
                      <Input
                        id="ogImage"
                        placeholder="https://... (1200x630 recommended)"
                        value={form.ogImage}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, ogImage: e.target.value }))
                        }
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="twitterImage" className="text-xs font-semibold text-muted-foreground">
                        Twitter Card Image URL
                      </Label>
                      <Input
                        id="twitterImage"
                        placeholder="https://..."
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

                  <div className="space-y-2 pt-2 border-t border-primary/10">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="flex size-7 items-center justify-center rounded-md bg-primary/10 text-primary">
                          <Braces className="size-3.5" />
                        </div>
                        <div>
                          <Label className="text-xs font-semibold text-muted-foreground">
                            JSON-LD Structured Data Blocks
                          </Label>
                          <p className="text-[11px] text-muted-foreground">
                            Schema.org markup (Service, FAQPage, BreadcrumbList, etc.). Multiple blocks are combined into one JSON-LD array.
                          </p>
                        </div>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={addJsonLdBlock}
                        className="h-8 gap-1 border-accent/40 text-accent hover:bg-accent/10 hover:text-accent"
                      >
                        <Plus className="size-3.5" /> Add Block
                      </Button>
                    </div>

                    {form.jsonLdBlocks.length === 0 ? (
                      <button
                        type="button"
                        onClick={addJsonLdBlock}
                        className="w-full rounded-lg border border-dashed border-primary/25 bg-primary/5 p-4 text-center text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:bg-primary/10"
                      >
                        No JSON-LD blocks yet. Click to add a block or use
                        &quot;Generate JSON-LD&quot; above.
                      </button>
                    ) : (
                      <div className="space-y-2.5">
                        {form.jsonLdBlocks.map((block, idx) => (
                          <div
                            key={idx}
                            className="rounded-lg border border-primary/15 bg-card p-2.5 space-y-1.5 shadow-xs"
                          >
                            <div className="flex items-center justify-between">
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-2.5 py-0.5 text-[11px] font-semibold text-accent">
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
                                <Trash2 className="size-4" />
                              </Button>
                            </div>
                            <textarea
                              rows={7}
                              placeholder='{"@context": "https://schema.org", "@type": "Service", "name": "..."}'
                              value={block}
                              onChange={(e) => updateJsonLdBlock(idx, e.target.value)}
                              className="w-full rounded-md border border-input bg-transparent px-3 py-1.5 font-mono text-xs shadow-xs focus:outline-hidden focus:ring-1 focus:ring-primary/40"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-6 pt-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="noIndex"
                        checked={form.noIndex}
                        onCheckedChange={(val) =>
                          setForm((prev) => ({ ...prev, noIndex: !!val }))
                        }
                      />
                      <Label htmlFor="noIndex" className="text-xs cursor-pointer">
                        No Index (hide from search engines)
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="noFollow"
                        checked={form.noFollow}
                        onCheckedChange={(val) =>
                          setForm((prev) => ({ ...prev, noFollow: !!val }))
                        }
                      />
                      <Label htmlFor="noFollow" className="text-xs cursor-pointer">
                        No Follow (tell crawlers not to follow links)
                      </Label>
                    </div>
                  </div>
                </div>
              </TabsContent>
              </fieldset>
            </Tabs>
          </div>

          <SheetFooter className="sticky bottom-0 border-t bg-background px-6 py-4 flex flex-row">
            <Button
              type="button"
              variant="destructive"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              {readOnly ? "Close" : "Cancel"}
            </Button>
            {!readOnly && (
              <Button variant="accent" type="submit" disabled={isSubmitting} className="min-w-28">
                {isSubmitting ? (
                  <>
                    <LoaderCircle className="mr-2 size-4 animate-spin" />
                    Saving...
                  </>
                ) : isEdit ? (
                  "Save Changes"
                ) : (
                  "Create Service"
                )}
              </Button>
            )}
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  )
}
