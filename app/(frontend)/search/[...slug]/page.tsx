import type { Metadata } from "next";
import { connection } from "next/server";
import Link from "next/link";
import { fetchQuery } from "convex/nextjs";
import { api } from "@/convex/_generated/api";
import SearchResults from "@/components/search-results";
import { Search, Building2, Newspaper } from "lucide-react";
import { Button } from "@/components/ui/button";

const SITE_NAME = "Joric Builders";
const SITE_URL = "https://joricbuilders.co.ke";

interface SearchResult {
  _id: string;
  type: "service" | "project" | "article";
  title: string;
  slug: string;
  summary: string;
  excerpt?: string;
  keywords?: string[];
  categoryId?: string;
  isFeatured?: boolean;
  heroImage?: string;
  heroMediaType?: string;
  areaServed?: string;
  publishedAt?: number;
  authorId?: string;
  readingTime?: number;
}

export const instant = false;

function capitalizeFirst(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatSearchQuery(slug: string[]): string {
  if (slug.length === 0) return "";
  return slug.map(decodeURIComponent).join(" ");
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string[] };
}): Promise<Metadata> {
  await connection();

  const slug = params.slug || [];
  const query = formatSearchQuery(slug);

  if (!query) {
    return {
      title: `Search | ${SITE_NAME}`,
      description: `Search ${SITE_NAME} for construction services, projects, and articles.`,
    };
  }

  return {
    title: `Search Results for "${query}" | ${SITE_NAME}`,
    description: `Search results for "${query}" on ${SITE_NAME}. Find construction services, projects, and articles matching your query.`,
    keywords: [query, "construction company Kenya", "building contractors Nairobi", "construction services", "Joric Builders"],
    alternates: {
      canonical: `${SITE_URL}/search/${encodeURIComponent(query)}`,
    },
    openGraph: {
      title: `Search Results for "${query}" | ${SITE_NAME}`,
      description: `Search results for "${query}" on ${SITE_NAME}.`,
      url: `${SITE_URL}/search/${encodeURIComponent(query)}`,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_KE",
    },
    twitter: {
      card: "summary_large_image",
      title: `Search Results for "${query}" | ${SITE_NAME}`,
      description: `Search results for "${query}" on ${SITE_NAME}.`,
    },
  };
}

export default async function SearchPage({
  params,
  searchParams,
}: {
  params: { slug: string[] };
  searchParams: { q?: string };
}) {
  await connection();

  const slug = params.slug || [];
  const urlQuery = searchParams.q || "";

  // Use slug for programmatic SEO, fallback to query param
  const query = slug.length > 0 ? formatSearchQuery(slug) : urlQuery;

  if (!query) {
    return (
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <Search className="mx-auto mb-4 size-16 text-muted-foreground" />
          <h1 className="text-3xl font-bold mb-2">Search Joric Builders</h1>
          <p className="text-muted-foreground mb-6">
            Enter a keyword, service name, or topic to find relevant content.
          </p>
          <form className="flex gap-2" action="/search">
            <input
              name="q"
              type="text"
              placeholder="Search..."
              className="flex-1 rounded-md border border-input px-4 py-2"
            />
            <Button type="submit">Search</Button>
          </form>
        </div>
      </div>
    );
  }

  // Simple direct search - no complex logic
  let results: { services: SearchResult[]; projects: SearchResult[]; articles: SearchResult[] } = {
    services: [],
    projects: [],
    articles: [],
  };

  try {
    results = await fetchQuery(api.search.searchAll, {
      query,
      limit: 50,
    });
    console.log("Search results for", query, ":", {
      services: results.services?.length,
      projects: results.projects?.length,
      articles: results.articles?.length,
    });
  } catch (error) {
    console.error("Search error:", error);
  }

  const totalCount =
    (results.services?.length || 0) +
    (results.projects?.length || 0) +
    (results.articles?.length || 0);

  const allResults = [
    ...(results.services || []).map((r: SearchResult) => ({ ...r, category: "Service" })),
    ...(results.projects || []).map((r: SearchResult) => ({ ...r, category: "Project" })),
    ...(results.articles || []).map((r: SearchResult) => ({ ...r, category: "Article" })),
  ];

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Search Results for "{query}"
          </h1>
          <p className="text-muted-foreground">
            {totalCount} result{totalCount !== 1 ? "s" : ""} found
          </p>
        </div>

        {/* Results */}
        {totalCount === 0 ? (
          <div className="text-center py-16">
            <Search className="mx-auto mb-4 size-12 text-muted-foreground" />
            <p className="text-lg font-medium mb-2">No results found</p>
            <p className="text-muted-foreground mb-6">
              Try a different search term or browse our services.
            </p>
            <Button
              render={<Link href="/services" />}
              nativeButton={false}
              variant="outline"
            >
              Browse Services
            </Button>
          </div>
        ) : (
          <SearchResults results={allResults} query={query} totalCount={totalCount} />
        )}

        {/* Browse suggestions */}
        <div className="mt-12 pt-8 border-t">
          <h2 className="text-lg font-semibold mb-4">Browse by category</h2>
          <div className="flex flex-wrap gap-3">
            <Button
              render={<Link href="/services" />}
              nativeButton={false}
              variant="outline"
            >
              <Building2 className="size-4 mr-2" />
              Services
            </Button>
            <Button
              render={<Link href="/projects" />}
              nativeButton={false}
              variant="outline"
            >
              <Building2 className="size-4 mr-2" />
              Projects
            </Button>
            <Button
              render={<Link href="/articles" />}
              nativeButton={false}
              variant="outline"
            >
              <Newspaper className="size-4 mr-2" />
              Articles
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
