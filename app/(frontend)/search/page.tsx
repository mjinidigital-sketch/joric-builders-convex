"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import SearchResults, { type SearchResultItem } from "@/components/search-results";
import {
  Search,
  X,
  LoaderCircle,
  Building2,
  Newspaper,
  Wrench,
  Sparkles,
  ArrowRight,
  HelpCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const POPULAR_SEARCHES = [
  "Precast Concrete",
  "T-Beams",
  "Architectural Design",
  "Commercial Construction",
  "Residential",
  "Renovation",
  "Construction Costs",
  "Building Approvals",
];

function SearchPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") || "";

  // State
  const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);
  const [query, setQuery] = useState(urlQuery);
  const [debouncedQuery, setDebouncedQuery] = useState(urlQuery);

  // Sync state when URL parameter changes externally (e.g. Back/Forward button)
  // Updating state during render avoids cascading renders caused by synchronous useEffect calls
  if (urlQuery !== prevUrlQuery) {
    setPrevUrlQuery(urlQuery);
    setQuery(urlQuery);
    setDebouncedQuery(urlQuery);
  }

  // Handle input change & debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query.trim());
      // Smoothly update browser URL without hard reload
      const newUrl = query.trim()
        ? `/search?q=${encodeURIComponent(query.trim())}`
        : "/search";
      window.history.replaceState(null, "", newUrl);
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  // Execute Convex search across all three tables: services, projects, articles
  const searchData = useQuery(
    api.search.searchAll,
    debouncedQuery ? { query: debouncedQuery, limit: 60 } : "skip"
  );

  const isSearching = debouncedQuery.length > 0 && searchData === undefined;

  // Flatten and prepare results from all three tables
  const allResults = useMemo<SearchResultItem[]>(() => {
    if (!searchData) return [];
    return [
      ...(searchData.services || []).map((s) => ({
        ...s,
        category: s.categoryName || "Service",
      })),
      ...(searchData.projects || []).map((p) => ({
        ...p,
        category: p.categoryName || "Project",
      })),
      ...(searchData.articles || []).map((a) => ({
        ...a,
        category: a.categoryName || "Article",
      })),
    ];
  }, [searchData]);

  const totalCount = allResults.length;
  const servicesCount = searchData?.services?.length || 0;
  const projectsCount = searchData?.projects?.length || 0;
  const articlesCount = searchData?.articles?.length || 0;

  const handleClear = () => {
    setQuery("");
    setDebouncedQuery("");
    router.replace("/search");
  };

  const handleSuggestionClick = (keyword: string) => {
    setQuery(keyword);
    setDebouncedQuery(keyword);
  };

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      {/* ── Search Hero & Input Header ─────────────────────────────────── */}
      <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-3xl font-black tracking-tight text-primary sm:text-4xl md:text-5xl">
          Search Joric Builders
        </h1>
       

        {/* ── Search Input Box ────────────────────────────────────────── */}
        <div className="relative mt-8">
          <div className="relative flex items-center">
            <Search className="pointer-events-none absolute left-4 size-5 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services, projects, articles, or keywords..."
              className="h-14 w-full rounded-2xl border-2 border-border bg-card pl-12 pr-28 text-base shadow-sm outline-none transition-all placeholder:text-muted-foreground/60 focus:border-primary focus:ring-4 focus:ring-primary/10"
              autoFocus
            />

            {/* Clear Button */}
            {query && (
              <button
                type="button"
                onClick={handleClear}
                className="absolute right-12 flex size-7 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                aria-label="Clear search query"
              >
                <X className="size-4" />
              </button>
            )}

            {/* Spinner indicator */}
            {isSearching && (
              <div className="absolute right-4 flex items-center justify-center">
                <LoaderCircle className="size-5 animate-spin text-primary" />
              </div>
            )}
          </div>
        </div>

        {/* ── Popular Search Chips ────────────────────────────────────── */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 text-sm">
          <span className="font-semibold text-muted-foreground">Popular:</span>
          {POPULAR_SEARCHES.map((term) => (
            <button
              key={term}
              onClick={() => handleSuggestionClick(term)}
              className="rounded-md border border-primary bg-card px-2.5 py-1 text-primary cursor-pointer transition-colors hover:border-primary/50 hover:bg-primary/5 hover:text-primary"
            >
              {term}
            </button>
          ))}
        </div>
      </div>

      {/* ── Results Container ─────────────────────────────────────────── */}
      <div className="mx-auto mt-12 max-w-4xl">
        {debouncedQuery ? (
          <div>
            {/* Search Header Summary */}
            <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-4">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                  Results for &ldquo;{debouncedQuery}&rdquo;
                </h2>
                <p className="text-xs text-muted-foreground sm:text-sm">
                  Found <span className="font-bold text-foreground">{totalCount}</span> total {totalCount === 1 ? "item" : "items"}{" "}
                  {totalCount > 0 && (
                    <span>
                      ({servicesCount} {servicesCount === 1 ? "service" : "services"},{" "}
                      {projectsCount} {projectsCount === 1 ? "project" : "projects"},{" "}
                      {articlesCount} {articlesCount === 1 ? "article" : "articles"})
                    </span>
                  )}
                </p>
              </div>

              {query && (
                <button
                  onClick={handleClear}
                  className="self-start text-xs font-semibold text-primary hover:underline sm:self-auto"
                >
                  Clear search
                </button>
              )}
            </div>

            {/* Results Content */}
            {isSearching ? (
              <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
                <LoaderCircle className="size-8 animate-spin text-primary" />
                <p className="text-sm font-medium text-muted-foreground">
                  Searching services, projects, and articles...
                </p>
              </div>
            ) : (
              <SearchResults
                results={allResults}
                query={debouncedQuery}
                totalCount={totalCount}
              />
            )}
          </div>
        ) : (
          /* ── Default / Empty State (No query yet) ──────────────────── */
          <div className="rounded-2xl border border-border/60 bg-card/60 p-8 shadow-sm sm:p-12">
            <h3 className="mb-6 text-center text-lg font-bold text-foreground sm:text-xl">
              Browse Joric Builders by category
            </h3>

            <div className="grid gap-4 sm:grid-cols-3">
              {/* Services Block */}
              <Link
                href="/services"
                className="group flex flex-col rounded-xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/50 hover:shadow-md"
              >
                <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-sky-50 text-primary dark:bg-sky-950/60 dark:text-sky-300">
                  <Wrench className="size-6" />
                </div>
                <h4 className="text-base font-bold text-foreground group-hover:text-primary">
                  Our Services
                </h4>
                <p className="mt-1 flex-1 text-xs leading-relaxed text-muted-foreground">
                  Architectural design, commercial & residential construction, interior fit-outs, and renovations.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                  Explore Services <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>

              {/* Projects Block */}
              <Link
                href="/projects"
                className="group flex flex-col rounded-xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#F88711]/50 hover:shadow-md"
              >
                <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-amber-50 text-[#F88711] dark:bg-amber-950/60 dark:text-amber-400">
                  <Building2 className="size-6" />
                </div>
                <h4 className="text-base font-bold text-foreground group-hover:text-[#F88711]">
                  Featured Projects
                </h4>
                <p className="mt-1 flex-1 text-xs leading-relaxed text-muted-foreground">
                  Explore completed residential villas, commercial complexes, and real-world construction case studies.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#F88711]">
                  View Portfolio <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>

              {/* Articles Block */}
              <Link
                href="/articles"
                className="group flex flex-col rounded-xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-emerald-500/50 hover:shadow-md"
              >
                <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
                  <Newspaper className="size-6" />
                </div>
                <h4 className="text-base font-bold text-foreground group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                  Articles & Insights
                </h4>
                <p className="mt-1 flex-1 text-xs leading-relaxed text-muted-foreground">
                  Construction cost estimates in Kenya, compliance checklists, architectural advice, and guides.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  Read Articles <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </div>

            {/* Need Help footer banner */}
            <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-xl bg-muted/40 p-4 text-center sm:flex-row sm:text-left">
              <div className="flex items-center gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <HelpCircle className="size-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-foreground">
                    Looking for a specific construction quote or consultation?
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Our team can assist with architectural plans, BOQs, and cost estimates.
                  </p>
                </div>
              </div>
              <Button
                render={<Link href="/contact" />}
                nativeButton={false}
                size="sm"
                className="shrink-0"
              >
                Contact Our Experts
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <main className="min-h-[80vh] bg-background">
      <Suspense
        fallback={
          <div className="flex min-h-[50vh] items-center justify-center">
            <LoaderCircle className="size-8 animate-spin text-primary" />
          </div>
        }
      >
        <SearchPageContent />
      </Suspense>
    </main>
  );
}
