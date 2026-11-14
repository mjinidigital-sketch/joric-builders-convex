import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import Link from "next/link";
import { fetchQuery } from "convex/nextjs";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChevronRight,
  Clock3,
  Flame,
  Home,
  Mail,
  Newspaper,
  Printer,
  Share2,
  Sparkles,
  TrendingUp,
} from "lucide-react";

import { api } from "@/convex/_generated/api";
import { ArticleHero } from "@/components/articles/article-hero";
import {
  ArticleBody,
  extractHeadingsFromHtml,
} from "@/components/articles/article-body";
import { ArticleEngagement } from "@/components/articles/article-engagement";
import { ArticleCard } from "@/components/articles/article-cards";
import { SocialShare } from "@/components/articles/social-share";
import { ReadingProgress } from "@/components/articles/reading-progress";
import { ArticleSidebarRight } from "@/components/articles/article-sidebar-right";
import { ArticleToc } from "@/components/articles/article-toc";
import {
  ArticleData,
  articleUrl,
  formatArticleDate,
} from "@/components/articles/article-types";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const instant = false;

const SITE_URL = "https://joricbuilders.co.ke";
const SITE_NAME = "Joric Builders";

async function getArticle(slug: string): Promise<ArticleData | null> {
  await connection();

  try {
    const article = await fetchQuery(api.articles.getBySlug, { slug });

    if (!article || article.status !== "published") return null;

    let categoryName: string | undefined;
    let categorySlug: string | undefined;

    if (article.categoryId) {
      try {
        const cats = await fetchQuery(api.categories.list, {
          type: "article",
        });

        const cat = cats?.find((c) => c._id === article.categoryId);

        categoryName = cat?.name;
        categorySlug = cat?.slug;
      } catch {
        // Category enrichment is optional.
      }
    }

    return {
      ...(article as object),
      categoryName,
      categorySlug,
    } as ArticleData;
  } catch (err) {
    console.warn(`[Articles] Could not fetch article "${slug}":`, err);
    return null;
  }
}

async function getRelated(
  slug: string,
  categoryId?: string,
): Promise<ArticleData[]> {
  await connection();

  try {
    const related = await fetchQuery(api.articles.getRelated, {
      slug,
      categoryId: categoryId as never,
      limit: 3,
    });

    return (related ?? []) as unknown as ArticleData[];
  } catch {
    return [];
  }
}

async function getTrending(slug: string): Promise<ArticleData[]> {
  await connection();

  try {
    const all = await fetchQuery(api.articles.listPublished, {
      limit: 6,
    });

    return ((all ?? []) as unknown as ArticleData[])
      .filter((a) => a.slug !== slug)
      .slice(0, 4);
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) {
    return {
      title: "Article Not Found | Joric Builders",
      description: "The requested article could not be found.",
    };
  }

  const title = article.metaTitle || `${article.title} | ${SITE_NAME}`;
  const description = article.metaDescription || article.summary;
  const pageUrl = article.canonicalUrl || `${SITE_URL}/articles/${slug}`;

  const ogImage =
    article.ogImage ||
    article.metaImage ||
    article.coverImage ||
    article.heroMediaUrl ||
    `${SITE_URL}/images/og-default.jpg`;

  const imageAlt = article.metaImageAlt || article.title;

  const keywords =
    article.keywords && article.keywords.length > 0
      ? article.keywords
      : [
          article.title,
          "Joric Builders",
          "construction articles Kenya",
          "building tips Nairobi",
          article.categoryName || "construction news",
        ];

  const publishedIso = article.publishedAt
    ? new Date(article.publishedAt).toISOString()
    : undefined;

  return {
    title,
    description,
    keywords,
    authors: [{ name: article.authorName || SITE_NAME }],
    creator: SITE_NAME,
    publisher: SITE_NAME,

    alternates: {
      canonical: pageUrl,
    },

    robots: {
      index: !article.noIndex,
      follow: !article.noFollow,
      googleBot: {
        index: !article.noIndex,
        follow: !article.noFollow,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },

    openGraph: {
      title: article.ogTitle || title,
      description: article.ogDescription || description,
      url: pageUrl,
      siteName: SITE_NAME,
      locale: "en_KE",
      type: "article",
      publishedTime: publishedIso,
      modifiedTime: article._creationTime
        ? new Date(article._creationTime).toISOString()
        : undefined,
      authors: article.authorName ? [article.authorName] : undefined,
      section: article.categoryName,
      tags: article.keywords,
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
      card:
        (article.twitterCard as "summary" | "summary_large_image") ||
        "summary_large_image",
      title: article.twitterTitle || title,
      description: article.twitterDescription || description,
      images: [article.twitterImage || ogImage],
    },
  };
}

export default async function ArticleDetailPage({ params }: PageProps) {
  await connection();

  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) {
    notFound();
  }

  const related = await getRelated(slug, article.categoryId);
  const trending = await getTrending(slug);
  const url = articleUrl(article);

  // Extract headings server-side for immediate TOC hydration
  const headings = extractHeadingsFromHtml(article.description);

  const fallbackJsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.summary,
      url: `${SITE_URL}${url}`,
      image: article.coverImage || article.heroMediaUrl,
      keywords: (article.keywords || []).join(", "),
      author: {
        "@type": "Person",
        name: article.authorName || SITE_NAME,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
      },
      datePublished: article.publishedAt
        ? new Date(article.publishedAt).toISOString()
        : undefined,
      dateModified: new Date(article._creationTime).toISOString(),
      articleSection: article.categoryName,
      inLanguage: "en-KE",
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
          name: "Articles",
          item: `${SITE_URL}/articles`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: article.title,
          item: `${SITE_URL}${url}`,
        },
      ],
    },
  ];

  return (
    <article className="min-h-screen bg-background text-foreground antialiased">
      {/* Top Reading Progress Bar */}
      <ReadingProgress
        title={article.title}
        categoryName={article.categoryName}
        readingTime={article.readingTime}
      />

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: article.structuredDataJson
            ? article.structuredDataJson
            : JSON.stringify(fallbackJsonLd),
        }}
      />

      {/* Modern Newspaper Masthead Topbar */}
      <header className="border-b border-border/80 bg-card/60 backdrop-blur-xs">
        <div className="container mx-auto max-w-7xl px-4 py-2.5 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
            {/* Breadcrumb Navigation */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 font-medium"
            >
              <Link
                href="/"
                className="flex items-center gap-1 transition-colors hover:text-primary"
              >
                <Home className="size-3 text-accent" />
                <span className="hidden sm:inline">Home</span>
              </Link>
              <ChevronRight className="size-3 text-muted-foreground/50" />
              <Link
                href="/articles"
                className="transition-colors hover:text-primary"
              >
                Articles
              </Link>
              {article.categoryName && (
                <>
                  <ChevronRight className="size-3 text-muted-foreground/50" />
                  <span className="font-semibold text-accent">
                    {article.categoryName}
                  </span>
                </>
              )}
            </nav>

            
           
          </div>
        </div>
      </header>

      {/* Article Hero Media & Title Section (Contained, Smaller Image + Banner Aside) */}
      <ArticleHero article={article} />

      {/* Main Newspaper Layout: Left Aside + Center Reading Area + Right Aside */}
      <main className="relative py-8 sm:py-12 lg:py-16">
        {/* Subtle ambient brand gradient backdrops */}
        <div className="pointer-events-none absolute left-0 top-20 -z-10 size-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-1/3 -z-10 size-96 rounded-full bg-accent/5 blur-3xl" />

        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          {/* 2-Column Modern Grid: Main Article on Left (8 cols) + Right Sidebar (4 cols) */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 xl:gap-10">
            {/* ────────────────────────────────────────────────────────
                MAIN CONTENT (Article Body, Engagement, In-Article Ads)
               ──────────────────────────────────────────────────────── */}
            <div className="col-span-12 lg:col-span-8 xl:col-span-8">
              {/* Mobile Table of Contents Accordion (Visible on < lg) */}
              <div className="mb-6 lg:hidden">
                <ArticleToc headings={headings} readingTime={article.readingTime} />
              </div>

              {/* Main Article Content Container */}
              <div className="rounded-2xl border border-border/70 bg-card p-5 sm:p-8 md:p-10 shadow-xs">
                <ArticleBody article={article} />
              </div>

              {/* Mobile Social Share Bar */}
              <div className="mt-8 rounded-xl border border-border/70 bg-card p-4 sm:p-5 shadow-xs lg:hidden">
                <SocialShare title={article.title} url={url} />
              </div>

              {/* Newsletter / Editorial Dispatch Callout */}
              <div className="mt-8 overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-accent/10 p-6 sm:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="max-w-md space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-accent">
                      <Mail className="size-3.5" />
                      <span>Weekly Building Dispatch</span>
                    </div>
                    <h3 className="text-base font-black text-primary sm:text-lg">
                      Stay Ahead of Kenya&apos;s Construction Trends
                    </h3>
                    <p className="text-xs text-muted-foreground sm:text-sm">
                      Get verified structural advice, NCA updates, material cost indexes, and architectural inspiration straight to your inbox.
                    </p>
                  </div>

                  <Link
                    href="/contact?ref=newsletter"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-xs font-bold text-accent-foreground shadow-xs transition-colors hover:bg-accent/90"
                  >
                    <span>Subscribe Free</span>
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </div>

              {/* Reader Engagement & Comments Section */}
              <div id="comments-section" className="mt-10 scroll-mt-28">
                <ArticleEngagement articleId={article._id} />
              </div>
            </div>

            {/* ────────────────────────────────────────────────────────
                RIGHT SIDEBAR (Social Share, Table of Contents, Author, Ads, Trending)
               ──────────────────────────────────────────────────────── */}
            <div className="hidden lg:col-span-4 lg:block xl:col-span-4">
              <div className="sticky top-24 space-y-6">
                <ArticleSidebarRight
                  article={article}
                  url={url}
                  headings={headings}
                  readingTime={article.readingTime}
                  trendingArticles={trending}
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* ────────────────────────────────────────────────────────
          RELATED ARTICLES SECTION (Newspaper Multi-Column Grid)
         ──────────────────────────────────────────────────────── */}
      {related.length > 0 && (
        <section className="relative border-t border-border/80 bg-muted/20 py-14 sm:py-20 lg:py-24">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6">
            {/* Section Header */}
            <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between border-b border-border/70 pb-6">
              <div className="max-w-2xl">
                <div className="mb-2 flex items-center gap-2">
                  <span className="h-1 w-6 rounded-full bg-accent" />
                  <span className="text-[11px] font-black uppercase tracking-[0.2em] text-accent">
                    More From Joric Builders
                  </span>
                </div>

                <h2 className="text-2xl font-black tracking-tight text-primary sm:text-3xl">
                  Related <span className="text-accent">Stories &amp; Guides</span>
                </h2>

                <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  Continue exploring vetted technical guides, Kenya building cost audits, and project case studies.
                </p>
              </div>

              <Link
                href="/articles"
                className="group inline-flex w-fit items-center gap-2 rounded-lg border border-primary/20 bg-card px-4 py-2 text-xs font-bold text-primary transition-all duration-200 hover:border-primary hover:bg-primary hover:text-white"
              >
                <span>Browse All Articles</span>
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Related Cards Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((rel) => (
                <ArticleCard key={rel._id} article={rel} />
              ))}
            </div>

            {/* Bottom Newspaper Decorative Accent */}
            <div className="mt-12 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <span className="h-px w-12 bg-border" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-accent font-bold">
                End of Section
              </span>
              <span className="h-px w-12 bg-border" />
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
