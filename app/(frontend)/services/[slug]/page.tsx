import { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { fetchQuery } from "convex/nextjs";
import { api } from "@/convex/_generated/api";
import { ServiceHero } from "@/components/services/service-hero";
import { ServiceFeatures } from "@/components/services/service-features";
import { ServiceOverview } from "@/components/services/service-overview";
import { ServiceGallery } from "@/components/services/service-gallery";
import { ServiceFaq } from "@/components/services/service-faq";
import { ServiceRelated } from "@/components/services/service-related";
import { ServiceCtaBanner } from "@/components/services/service-cta-banner";
import { ServiceData } from "@/components/services/service-types";
import {
  getFallbackServiceBySlug,
  getAllFallbackServices,
  getRelatedFallbackServices,
} from "@/lib/services-fallback";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const instant = false;

const SITE_URL = "https://joricbuilders.co.ke";
const SITE_NAME = "Joric Builders";

/**
 * Fetch service data with resilient Convex-first + fallback resolution
 */
async function getService(slug: string): Promise<ServiceData | null> {
  await connection();
  try {
    const liveService = await fetchQuery(api.services.getBySlug, { slug });
    if (liveService) {
      return liveService as unknown as ServiceData;
    }
  } catch (err) {
    console.warn(`[Services] Could not fetch live service for "${slug}", falling back:`, err);
  }

  // Fallback to static seed data
  const fallback = getFallbackServiceBySlug(slug);
  if (!fallback) return null;

  return {
    ...fallback,
    status: "published",
    categoryName: fallback.categorySlug,
  } as unknown as ServiceData;
}

/**
 * Fetch related services
 */
async function getRelatedServices(
  slug: string,
  categoryId?: string,
  categorySlug?: string
): Promise<ServiceData[]> {
  await connection();
  try {
    const liveRelated = await fetchQuery(api.services.getRelated, {
      slug,
      categoryId: categoryId as never,
      limit: 3,
    });
    if (liveRelated && liveRelated.length > 0) {
      return liveRelated as unknown as ServiceData[];
    }
  } catch (err) {
    console.warn("[Services] Could not fetch live related services:", err);
  }

  return getRelatedFallbackServices(slug, categorySlug, 3) as unknown as ServiceData[];
}

/**
 * Dynamic SEO Generation from the schema's SEO section
 */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getService(slug);

  if (!service) {
    return {
      title: "Service Not Found | Joric Builders",
      description: "The requested construction service could not be found.",
    };
  }

  const title = service.metaTitle || `${service.title} | ${SITE_NAME}`;
  const description = service.metaDescription || service.summary;
  const pageUrl = service.canonicalUrl || `${SITE_URL}/services/${slug}`;
  const ogImage =
    service.ogImage ||
    service.metaImage ||
    service.coverImage ||
    service.heroMediaUrl ||
    `${SITE_URL}/images/og-default.jpg`;
  const imageAlt = service.metaImageAlt || service.title;
  const keywords =
    service.keywords && service.keywords.length > 0
      ? service.keywords
      : [
          service.title,
          "Joric Builders",
          "construction Kenya",
          "civil engineering",
          "building contractor Nairobi",
          "NCA certified contractor",
        ];

  return {
    title,
    description,
    keywords,
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    alternates: {
      canonical: pageUrl,
    },
    robots: {
      index: !service.noIndex,
      follow: !service.noFollow,
      googleBot: {
        index: !service.noIndex,
        follow: !service.noFollow,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title: service.ogTitle || title,
      description: service.ogDescription || description,
      url: pageUrl,
      siteName: SITE_NAME,
      locale: "en_KE",
      type: (service.ogType as "website" | "article") || "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: (service.twitterCard as "summary" | "summary_large_image") || "summary_large_image",
      title: service.twitterTitle || title,
      description: service.twitterDescription || description,
      images: [service.twitterImage || ogImage],
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  await connection();
  const { slug } = await params;
  const service = await getService(slug);

  if (!service) {
    notFound();
  }

  const related = await getRelatedServices(
    slug,
    service.categoryId,
    service.category?.slug || service.categorySlug
  );

  // Generate Schema.org JSON-LD structured data
  const jsonLd = [
    // Service schema
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.summary,
      url: `${SITE_URL}/services/${service.slug}`,
      image: service.coverImage || service.heroMediaUrl,
      provider: {
        "@type": "LocalBusiness",
        name: SITE_NAME,
        telephone: "+254722000000",
        url: SITE_URL,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Nairobi",
          addressCountry: "KE",
        },
      },
      areaServed: {
        "@type": "Country",
        name: "Kenya",
      },
      ...(service.startingPrice
        ? {
            offers: {
              "@type": "Offer",
              price: service.startingPrice,
              priceCurrency: service.currency || "KES",
              availability: "https://schema.org/InStock",
            },
          }
        : {}),
    },
    // Breadcrumbs schema
    {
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
          name: service.title,
          item: `${SITE_URL}/services/${service.slug}`,
        },
      ],
    },
    // FAQPage schema if faqs exist
    ...(service.faqs && service.faqs.length > 0
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: service.faqs.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: f.answer,
              },
            })),
          },
        ]
      : []),
  ];

  return (
    <article className="min-h-screen bg-background text-foreground">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: service.structuredDataJson
            ? service.structuredDataJson
            : JSON.stringify(jsonLd),
        }}
      />

      {/* 1. Service Hero Section */}
      <ServiceHero service={service} />

      {/* 2. Feature / Capabilities Section */}
      <ServiceFeatures
        features={service.features}
        serviceTitle={service.title}
      />

      {/* 3. Detailed Scope, Specifications & Process */}
      <ServiceOverview service={service} />

      {/* 4. Project Showcase / Gallery */}
      <ServiceGallery
        gallery={service.gallery}
        serviceTitle={service.title}
      />

      {/* 5. FAQ Section */}
      <ServiceFaq
        faqs={service.faqs}
        serviceTitle={service.title}
      />

      {/* 6. Related Services Section */}
      <ServiceRelated
        relatedServices={related}
        currentSlug={service.slug}
      />

      {/* 7. Bottom Conversion Banner */}
      <ServiceCtaBanner service={service} />
    </article>
  );
}
