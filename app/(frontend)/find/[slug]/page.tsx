import type { Metadata } from "next";
import { cache } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import { connection } from "next/server";
import { fetchQuery } from "convex/nextjs";
import { api } from "@/convex/_generated/api";
import ProgrammaticResults, {
  type FindPageData,
} from "@/components/find/programmatic-results";

const SITE_NAME = "Joric Builders";
const SITE_URL = "https://joricbuilders.co.ke";
const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-default.jpg`;

export const instant = false;

interface PageProps {
  params: Promise<{ slug: string }>;
}

/** Force lowercase, hyphenated slugs — anything else redirects to canonical. */
function normalizeSlug(raw: string): string {
  return decodeURIComponent(raw)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function slugToDisplay(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function absoluteUrl(url?: string | null): string | undefined {
  if (!url) return undefined;
  if (url.startsWith("http")) return url;
  return `${SITE_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}

const KNOWN_CITIES = [
  "Nairobi",
  "Mombasa",
  "Kisumu",
  "Nakuru",
  "Eldoret",
  "Thika",
  "Kiambu",
  "Karen",
  "Westlands",
  "Ruaka",
  "Ruiru",
  "Machakos",
  "Nyeri",
  "Nanyuki",
];

function deriveLocation(data: FindPageData): string {
  const haystack = [
    data.settings.address,
    ...data.projects.flatMap((p) => [p.areaServed, p.location].filter(Boolean)),
  ]
    .join(" ")
    .toLowerCase();

  for (const city of KNOWN_CITIES) {
    if (haystack.includes(city.toLowerCase())) return city;
  }
  return "Kenya";
}

function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).replace(/[\s,.;:!?-]+$/, "")}…`;
}

/** Shared between generateMetadata and the page (deduped per request). */
const getFindData = cache(async (queryText: string): Promise<FindPageData> => {
  await connection();
  return (await fetchQuery(api.search.findPage, {
    query: queryText,
    limit: 9,
  })) as unknown as FindPageData;
});

async function resolveParams(rawSlug: string) {
  const canonical = normalizeSlug(rawSlug);
  if (!canonical) return null;
  if (canonical !== rawSlug.toLowerCase()) {
    permanentRedirect(`/find/${canonical}`);
  }
  return canonical;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const canonical = await resolveParams(slug);
  if (!canonical) {
    return { title: `Find | ${SITE_NAME}`, robots: { index: false, follow: false } };
  }

  const displayQuery = slugToDisplay(canonical);
  const data = await getFindData(canonical.replace(/-/g, " "));

  // Anti-thin-content gate: never emit indexable metadata for sparse pages
  if (!data || data.totalCount < 2) {
    return {
      title: `${displayQuery} | ${SITE_NAME}`,
      robots: { index: false, follow: true },
      alternates: { canonical: `${SITE_URL}/find/${canonical}` },
    };
  }

  const { settings } = data;
  const location = deriveLocation(data);
  const pageUrl = `${SITE_URL}/find/${canonical}`;

  const counts = [
    data.services.length > 0 &&
      `${data.services.length} service${data.services.length === 1 ? "" : "s"}`,
    data.projects.length > 0 &&
      `${data.projects.length} completed project${data.projects.length === 1 ? "" : "s"}`,
    data.articles.length > 0 &&
      `${data.articles.length} guide${data.articles.length === 1 ? "" : "s"}`,
  ]
    .filter(Boolean)
    .join(", ");

  const cta = settings.phone
    ? `Call ${settings.phone} for a free quote.`
    : "Get in touch with our team today.";

  const titleQuery = displayQuery
    .toLowerCase()
    .includes(location.toLowerCase())
    ? displayQuery
    : `${displayQuery} in ${location}`;
  const title = `${titleQuery} | ${settings.siteName || SITE_NAME}`;
  const description = truncate(
    `Explore ${displayQuery.toLowerCase()} in ${location}: ${counts} from ${settings.siteName}. ${cta}`,
    160
  );

  const keywords = Array.from(
    new Set(
      [
        displayQuery,
        `${displayQuery} ${location}`,
        `${displayQuery} Kenya`,
        `${displayQuery} contractor`,
        settings.siteName,
        ...(data.services[0]?.keywords ?? []),
        ...(data.projects[0]?.keywords ?? []),
        ...(data.articles[0]?.keywords ?? []),
      ]
        .filter(Boolean)
        .slice(0, 12)
    )
  );

  const ogImage =
    absoluteUrl(data.featuredImage) ||
    absoluteUrl(settings.defaultMetaImage) ||
    DEFAULT_OG_IMAGE;

  return {
    title,
    description,
    keywords,
    authors: [{ name: settings.siteName || SITE_NAME }],
    creator: settings.siteName || SITE_NAME,
    publisher: settings.siteName || SITE_NAME,
    alternates: { canonical: pageUrl },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: settings.siteName || SITE_NAME,
      locale: "en_KE",
      type: "website",
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function FindPage({ params }: PageProps) {
  const { slug } = await params;
  const canonical = await resolveParams(slug);
  if (!canonical) notFound();

  const data = await getFindData(canonical.replace(/-/g, " "));

  // Anti-thin-content gate: < 2 combined results → real 404
  if (!data || data.totalCount < 2) notFound();

  const displayQuery = slugToDisplay(canonical);
  const location = deriveLocation(data);
  const pageUrl = `${SITE_URL}/find/${canonical}`;
  const siteName = data.settings.siteName || SITE_NAME;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `${displayQuery} — ${siteName}`,
      description: truncate(
        `${displayQuery} services, projects and guides${location !== "Kenya" ? ` in ${location}` : ""} from ${siteName}.`,
        300
      ),
      url: pageUrl,
      image: absoluteUrl(data.featuredImage) || absoluteUrl(data.settings.defaultMetaImage),
      provider: {
        "@type": "LocalBusiness",
        name: siteName,
        telephone: data.settings.phone,
        email: data.settings.email,
        url: SITE_URL,
        address: {
          "@type": "PostalAddress",
          streetAddress: data.settings.address,
          addressCountry: "KE",
        },
      },
      areaServed: {
        "@type": "Country",
        name: "Kenya",
      },
    },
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
          name: displayQuery,
          item: pageUrl,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `${displayQuery} results`,
      numberOfItems: data.totalCount,
      itemListElement: [
        ...data.services.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: s.title,
          url: `${SITE_URL}/services/${s.slug}`,
        })),
        ...data.projects.map((p, i) => ({
          "@type": "ListItem",
          position: data.services.length + i + 1,
          name: p.title,
          url: `${SITE_URL}/projects/${p.slug}`,
        })),
        ...data.articles.map((a, i) => ({
          "@type": "ListItem",
          position: data.services.length + data.projects.length + i + 1,
          name: a.title,
          url: `${SITE_URL}/articles/${a.slug}`,
        })),
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <ProgrammaticResults
          data={data}
          displayQuery={displayQuery}
          location={location}
        />
      </div>
    </main>
  );
}
