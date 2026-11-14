
import type { Metadata } from "next";
import { connection } from "next/server";
import Link from "next/link";
import { fetchQuery } from "convex/nextjs";
import { api } from "@/convex/_generated/api";

import {
  ArrowRight,
  ArrowUpRight,
  Flame,
  Newspaper,
  Sparkles,
} from "lucide-react";

import {
  ArticleCard,
  ArticleListRow,
  BreakingNewsCard,
  CategoryCard,
  TrendingArticlesCard,
} from "@/components/articles/article-cards";

import {
  ArticleCategory,
  ArticleData,
  articleUrl,
} from "@/components/articles/article-types";

import { FeaturedNewsGrid } from "@/components/FeaturedNewsGrid";
import { ArticlesSearch } from "@/components/articles/articles-search";

export const instant = false;

// ─── SEO Metadata ────────────────────────────────────────────

export const metadata: Metadata = {
  title: "Construction Articles & Insights | Joric Builders Kenya",
  description:
    "Read expert construction articles, building tips, structural engineering insights, and industry news from Joric Builders — Kenya's trusted building contractors.",
  keywords: [
    "construction articles Kenya",
    "building tips Nairobi",
    "construction news Kenya",
    "structural engineering insights",
    "Joric Builders blog",
  ],
  alternates: {
    canonical: "https://joricbuilders.co.ke/articles",
  },
  openGraph: {
    title: "Construction Articles & Insights | Joric Builders Kenya",
    description:
      "Expert construction articles, building tips, and industry insights from Joric Builders.",
    url: "https://joricbuilders.co.ke/articles",
    siteName: "Joric Builders",
    type: "website",
    locale: "en_KE",
  },
};

// ─── Helpers ─────────────────────────────────────────────────

function isBreakingNews(publishedAt?: number) {
  return Boolean(
    publishedAt &&
      Date.now() - publishedAt < 48 * 60 * 60 * 1000
  );
}

async function getArticles(): Promise<ArticleData[]> {
  try {
    const live = await fetchQuery(api.articles.listPublished, {
      limit: 100,
    });

    return (live ?? []) as unknown as ArticleData[];
  } catch {
    return [];
  }
}

async function getCategories(): Promise<ArticleCategory[]> {
  try {
    const cats = await fetchQuery(api.categories.list, {
      type: "article",
    });

    return ((cats ?? []) as ArticleCategory[]).filter(
      (category) =>
        (category as { isActive?: boolean }).isActive !== false
    );
  } catch {
    return [];
  }
}

// ─── Section Heading ─────────────────────────────────────────

function SectionHeading({
  eyebrow,
  title,
  description,
  href,
  linkLabel = "View All",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
      <div className="flex items-start gap-3.5">
        <div className="mt-1 h-10 w-1 shrink-0 rounded-full bg-gradient-to-b from-accent to-primary" />

        <div>
          <p className="mb-1.5 flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-accent">
            <Sparkles className="size-3" />
            {eyebrow}
          </p>

          <h2 className="text-2xl font-black leading-tight tracking-tight text-primary sm:text-3xl">
            {title}
          </h2>

          {description && (
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              {description}
            </p>
          )}
        </div>
      </div>

      {href && (
        <Link
          href={href}
          className="group inline-flex shrink-0 items-center gap-2 rounded-sm border border-primary/20 bg-primary/5 px-4 py-2.5 text-xs font-bold text-primary transition-all duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground"
        >
          {linkLabel}
          <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}

// ─── Breaking News Strip ─────────────────────────────────────

function BreakingNewsStrip({
  article,
}: {
  article: ArticleData;
}) {
  return (
    <div className="mb-8 overflow-hidden rounded-md border border-accent/20 bg-accent/5">
      <div className="flex flex-col sm:flex-row sm:items-center">
        <div className="flex shrink-0 items-center gap-2 bg-primary px-4 py-3 text-white">
          <Flame className="size-4" />
          <span className="text-[10px] font-black uppercase tracking-widest">
            Breaking News
          </span>
        </div>

        <Link
          href={articleUrl(article)}
          className="group flex min-w-0 flex-1 items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-accent/10"
        >
          <span className="line-clamp-1 text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
            {article.title}
          </span>

          <ArrowRight className="size-4 shrink-0 text-accent transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}

// ─── Empty State ─────────────────────────────────────────────

function EmptyArticles() {
  return (
    <div className="rounded-xl border border-dashed border-border bg-muted/20 px-6 py-16 text-center">
      <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-primary/10">
        <Newspaper className="size-6 text-primary" />
      </div>

      <h3 className="text-lg font-bold text-foreground">
        No articles published yet
      </h3>

      <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
        Check back soon for construction insights, expert advice
        and the latest industry updates.
      </p>
    </div>
  );
}

// ─── Main Articles Page ───────────────────────────────────────

export default async function ArticlesPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  await connection();

  const [articles, categories] = await Promise.all([
    getArticles(),
    getCategories(),
  ]);

  // Filter by search query if provided
  const searchQuery = searchParams.q?.toLowerCase();
  const filteredArticles = searchQuery
    ? articles.filter(
        (a) =>
          a.title.toLowerCase().includes(searchQuery) ||
          (a.summary || "").toLowerCase().includes(searchQuery) ||
          (a.categoryName || "").toLowerCase().includes(searchQuery)
      )
    : articles;

  // Sort articles by publication date
  const sorted = [...filteredArticles].sort(
    (a, b) =>
      (b.publishedAt ?? 0) - (a.publishedAt ?? 0)
  );

  // Prioritize manually featured article
  const featuredArticle =
    sorted.find((article) => article.isFeatured) ?? sorted[0];

  // Put selected featured article first in the hero grid
  const heroArticles = featuredArticle
    ? [
        featuredArticle,
        ...sorted.filter(
          (article) => article._id !== featuredArticle._id
        ),
      ]
    : [];

  const rest = sorted.filter(
    (article) => article._id !== featuredArticle?._id
  );

  const latest = rest.slice(0, 8);

  const trending = sorted.slice(0, 5);

  const breaking = sorted.find((article) =>
    isBreakingNews(article.publishedAt)
  );

  const categoryCounts = categories.map((category) => ({
    category,
    count: articles.filter(
      (article) => article.categoryId === category._id
    ).length,
  }));

  const activeCategories = categoryCounts.filter(
    ({ count }) => count > 0
  );

  return (
    <main className="min-h-screen overflow-hidden bg-background">

      {/* ─── Editorial Introduction ─── */}
    
      {/* ─── Featured Editorial Section ─── */}
      {heroArticles.length > 0 && (
        <section className="mt-8">
          <FeaturedNewsGrid
            articles={heroArticles}
            showBreadcrumb
            heading="Read Our Construction Articles"
          />
        </section>
      )}

      {/* ─── Main Content ─── */}
      <section
        id="latest-articles"
        className="container mx-auto px-4 py-12 sm:px-6 md:py-16 lg:px-8"
      >
        {/* Search Bar */}
        <div className="mb-8">
          <ArticlesSearch />
        </div>

        {/* Breaking News */}
        {breaking && (
          <BreakingNewsStrip article={breaking} />
        )}

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">

          {/* ─── Latest Articles ─── */}
          <div className="min-w-0 lg:col-span-8">

            <SectionHeading
              eyebrow="Stay Informed"
              title={searchQuery ? `Search Results` : "Latest Articles"}
              description={searchQuery ? `Found ${sorted.length} article${sorted.length !== 1 ? "s" : ""} matching "${searchParams.q}".` : "Fresh perspectives, expert knowledge and the latest developments in construction."}
              href={!searchQuery ? "/articles" : undefined}
              linkLabel={!searchQuery ? "All Articles" : undefined}
            />

            {latest.length > 0 ? (
              <div className="divide-y divide-border border-y border-border">
                {latest.map((article) => (
                  <ArticleListRow
                    key={article._id}
                    article={article}
                  />
                ))}
              </div>
            ) : (
              <EmptyArticles />
            )}

            {/* Latest article footer */}
            {latest.length > 0 && (
              <div className="mt-7 flex justify-center">
                <Link
                  href="/articles"
                  className="group inline-flex items-center gap-2 rounded-sm border border-primary/20 bg-primary/5 px-6 py-3 text-sm font-bold text-primary transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  Explore More Articles
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            )}
          </div>

          {/* ─── Sidebar ─── */}
          <aside className="space-y-8 lg:col-span-4">

            {/* Trending */}
            {trending.length > 0 && (
              <div className="overflow-hidden rounded-xl border border-border bg-card">
                <div className="flex items-center justify-between border-b border-border bg-primary px-5 py-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex size-8 items-center justify-center rounded-md bg-accent">
                      <Flame className="size-4 text-white" />
                    </div>

                    <h3 className="font-extrabold tracking-tight text-white text-xl">
                      Trending Now
                    </h3>
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted">
                    Top Stories
                  </span>
                </div>

                <div className="p-2">
                  <TrendingArticlesCard articles={trending} />
                </div>
              </div>
            )}

            {/* Breaking News Card */}
            {breaking && (
              <div className="overflow-hidden rounded-xl border border-accent/20 bg-accent/[0.04] p-5">
                <div className="mb-3 flex items-center gap-2 text-accent">
                  <Flame className="size-4" />
                  <span className="text-[10px] font-extrabold uppercase tracking-widest">
                    Just Published
                  </span>
                </div>

                <BreakingNewsCard article={breaking} />
              </div>
            )}

            {/* Categories */}
            {activeCategories.length > 0 && (
              <div className="overflow-hidden rounded-md border border-border bg-card">
                <div className="border-b border-border px-5 py-4 bg-primary">
                  <p className="mb-1 text-[10px] font-extrabold uppercase tracking-widest text-accent">
                    Discover More
                  </p>

                  <h3 className="text-lg font-extrabold tracking-tight text-white">
                    Explore Categories
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-2 p-4 sm:grid-cols-2 lg:grid-cols-1">
                  {activeCategories
                    .slice(0, 6)
                    .map(({ category, count }) => (
                      <CategoryCard
                        key={category._id}
                        category={category}
                        count={count}
                      />
                    ))}
                </div>
              </div>
            )}

            {/* Brand promotional panel */}
            <div className="relative isolate overflow-hidden rounded-xl bg-primary p-6 text-white">
              <div className="absolute -right-12 -top-12 size-40 rounded-full bg-accent/25 blur-2xl" />

              <div className="relative">
             

                <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-white/80">
                  Joric Builders
                </p>

                <h3 className="text-xl font-black leading-tight text-white">
                  Building Knowledge.
                  <br />
                  Building Better.
                </h3>

                <p className="mt-3 text-xs  text-primary-foreground/75">
                  Get inspired with practical construction insights
                  and professional building guidance.
                </p>

                <Link
                  href="/"
                  className="mt-5 inline-flex items-center gap-2 rounded-sm bg-accent px-4 py-2.5 text-xs font-extrabold text-accent-foreground transition-all hover:brightness-110"
                >
                  Discover Joric Builders
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>

          </aside>
        </div>
      </section>

      {/* ─── Browse by Topic ─── */}
      {activeCategories.length > 0 && (
        <section
          id="browse-topics"
          className="relative border-y border-border bg-muted/30 py-14 md:py-20"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">

            <SectionHeading
              eyebrow="Explore Our Content"
              title="Browse by Topic"
              description="Find expert articles and insights organized around the topics that matter to your next building project."
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {activeCategories
                .slice(0, 6)
                .map(({ category, count }) => (
                  <CategoryCard
                    key={category._id}
                    category={category}
                    count={count}
                  />
                ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── More Articles ─── */}
      {rest.length > 8 && (
        <section className="container mx-auto px-4 py-14 sm:px-6 md:py-20 lg:px-8">

          <SectionHeading
            eyebrow="Keep Exploring"
            title="More Articles"
            description="More ideas, knowledge and construction inspiration from Joric Builders."
            href="/articles"
            linkLabel="View All"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.slice(8, 20).map((article) => (
              <ArticleCard
                key={article._id}
                article={article}
              />
            ))}
          </div>
        </section>
      )}

      {/* ─── Editorial Bottom Banner ─── */}
      <section className="container mx-auto px-4 pb-14 sm:px-6 md:pb-20 lg:px-8">
        <div className="relative isolate overflow-hidden rounded-2xl bg-primary px-6 py-10 text-primary-foreground sm:px-10 md:py-14">
          <div className="absolute -right-16 -top-20 size-72 rounded-full bg-accent/20 blur-3xl" />
          <div className="absolute -bottom-24 left-1/3 size-56 rounded-full bg-primary-foreground/10 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="mb-3 flex items-center gap-2 text-accent">
                <Sparkles className="size-4" />
                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em]">
                  Build With Confidence
                </span>
              </div>

              <h2 className="text-2xl font-black text-white tracking-tight sm:text-3xl md:text-4xl">
                Planning Your Next Building Project?
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-primary-foreground/75 sm:text-base">
                Connect with Joric Builders for professional
                construction services and expert building solutions.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-accent px-6 py-3.5 text-sm font-extrabold text-accent-foreground shadow-lg transition-all hover:-translate-y-1 hover:brightness-110"
            >
              Talk to Our Team
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
