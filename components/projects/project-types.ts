export interface ProjectGalleryItem {
  mediaUrl: string;
  mediaType: "image" | "video";
  caption?: string;
  altText?: string;
  sortOrder?: number;
}

export interface ProjectFaqItem {
  question: string;
  answer: string;
  sortOrder?: number;
}

export interface ProjectUsefulLink {
  label: string;
  url: string;
  description?: string;
  isExternal?: boolean;
  sortOrder?: number;
}

export interface ProjectStat {
  label: string;
  value: string;
  unit?: string;
  sortOrder?: number;
}

export interface ProjectData {
  _id?: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  excerpt?: string;
  clientName?: string;
  categoryId?: string;
  categoryName?: string;
  categorySlug?: string;
  category?: {
    name: string;
    slug: string;
    description?: string;
  } | null;
  status?: "draft" | "published" | "archived";
  sortOrder?: number;
  projectStatus?:
    | "planning"
    | "in_progress"
    | "completed"
    | "on_hold"
    | "cancelled";
  isFeatured?: boolean;
  projectDuration?: string;
  publishedAt?: number;
  coverImage?: string;
  coverImageAlt?: string;

  // Hero section
  heroTitle?: string;
  heroSubtitle?: string;
  heroDescription?: string;
  heroMediaType?: "image" | "video" | "none";
  heroMediaUrl?: string;
  heroMediaAlt?: string;
  heroVideoThumbnail?: string;
  heroCta?: string;
  heroCtaUrl?: string;
  heroCtaSecondary?: string;
  heroCtaSecondaryUrl?: string;

  // Location
  location?: string;
  street?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
  areaServed?: string[];

  // Collections
  gallery?: ProjectGalleryItem[];
  faqs?: ProjectFaqItem[];
  usefulLinks?: ProjectUsefulLink[];
  stats?: ProjectStat[];

  // Project value
  projectValue?: number;
  currency?: string;

  // CTA
  ctaText?: string;
  ctaUrl?: string;

  // SEO
  metaTitle?: string;
  metaDescription?: string;
  metaImage?: string;
  metaImageAlt?: string;
  keywords?: string[];
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: string;
  twitterCard?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  structuredDataJson?: string;
  noIndex?: boolean;
  noFollow?: boolean;
}
