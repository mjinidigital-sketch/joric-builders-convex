export interface ServiceFeature {
  title: string;
  description?: string;
  iconUrl?: string;
  sortOrder?: number;
}

export interface ServiceGalleryItem {
  mediaUrl: string;
  mediaType: "image" | "video";
  caption?: string;
  altText?: string;
  sortOrder?: number;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
  sortOrder?: number;
}

export interface ServiceUsefulLink {
  label: string;
  url: string;
  description?: string;
  isExternal?: boolean;
  sortOrder?: number;
}

export interface ServiceData {
  _id?: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  excerpt?: string;
  categoryId?: string;
  categoryName?: string;
  categorySlug?: string;
  category?: {
    name: string;
    slug: string;
    description?: string;
  } | null;
  tagIds?: string[];
  status?: "draft" | "published" | "archived";
  isFeatured?: boolean;
  sortOrder?: number;
  publishedAt?: number;
  coverImage?: string;
  coverImageAlt?: string;
  iconUrl?: string;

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

  // Collections
  gallery?: ServiceGalleryItem[];
  faqs?: ServiceFaqItem[];
  usefulLinks?: ServiceUsefulLink[];
  features?: ServiceFeature[];

  // Pricing
  pricingNote?: string;
  startingPrice?: number;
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

