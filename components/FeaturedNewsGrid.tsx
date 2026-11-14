
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronRight,
  Clock3,
  Flame,
  Home,
  Newspaper,
  Tag,
} from "lucide-react";

import {
  ArticleData,
  articleUrl,
  formatArticleDate,
} from "./articles/article-types";

interface FeaturedNewsGridProps {
  articles?: ArticleData[];
  showBreadcrumb?: boolean;
  heading?: string;
}

// ─── Breadcrumb ──────────────────────────────────────────────

function Breadcrumb() {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-6 flex items-center gap-2 text-xs text-muted-foreground"
    >
      <Link
        href="/"
        className="flex items-center gap-1.5 transition-colors hover:text-primary"
      >
        <Home className="size-3.5" />
        Home
      </Link>

      <ChevronRight className="size-3.5 opacity-50" />

      <Link
        href="/articles"
        className="flex items-center gap-1.5 transition-colors hover:text-primary"
      >
        <Newspaper className="size-3.5" />
        Articles & News
      </Link>

      <ChevronRight className="size-3.5 opacity-50" />

      <span className="font-semibold text-foreground">
        Featured Stories
      </span>
    </nav>
  );
}

// ─── Category Label ──────────────────────────────────────────

function CategoryPill({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-sm border border-accent/30 bg-accent px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white shadow-sm">
      <Tag className="size-3" />
      {name}
    </span>
  );
}

// ─── Featured Article Card ───────────────────────────────────

function FeaturedCard({
  article,
  large = false,
  priority = false,
  variant = "default",
}: {
  article: ArticleData;
  large?: boolean;
  priority?: boolean;
  variant?: "default" | "compact";
}) {
  const image = article.coverImage || article.heroMediaUrl;
  const title = article.heroTitle || article.title;

  return (
    <Link
      href={articleUrl(article)}
      aria-label={`Read article: ${title}`}
      className="group relative isolate flex h-full min-h-0 w-full overflow-hidden rounded-md bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      style={{
        minHeight:
          variant === "compact" ? 190 : large ? 360 : 230,
      }}
    >
      {/* Article Image */}
      {image ? (
        <Image
          src={image}
          alt={
            article.heroMediaAlt ||
            article.coverImageAlt ||
            title
          }
          fill
          priority={priority}
          sizes={
            large
              ? "(max-width: 768px) 100vw, 50vw"
              : "(max-width: 768px) 50vw, 25vw"
          }
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/80 to-accent" />
      )}

      {/* Professional Image Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/5 transition-all duration-500 group-hover:from-black/95 group-hover:via-black/50" />

      {/* Subtle Brand Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-accent/10 opacity-70" />

      {/* Featured Badge */}
      {article.isFeatured && (
        <div className="absolute left-4 top-4 z-20 inline-flex items-center gap-1.5 rounded-sm bg-accent px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg sm:left-5 sm:top-5">
          <Flame className="size-3.5" />
          Featured
        </div>
      )}

      {/* Hover Arrow */}
      <div className="absolute right-4 top-4 z-20 flex size-9 translate-y-2 items-center justify-center rounded-full border border-white/30 bg-black/20 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <ArrowUpRight className="size-4" />
      </div>

      {/* Article Content */}
      <div
        className={`relative z-10 mt-auto w-full ${
          large
            ? "p-5 sm:p-7 lg:p-8"
            : variant === "compact"
              ? "p-3.5 sm:p-4 lg:p-5"
              : "p-4 sm:p-5 lg:p-6"
        }`}
      >
        {/* Category */}
        {article.categoryName && (
          <div className="mb-3">
            <CategoryPill name={article.categoryName} />
          </div>
        )}

        {/* Title */}
        <h2
          className={`font-extrabold leading-[1.12] tracking-tight text-white transition-colors duration-300 group-hover:text-white/85 ${
            large
              ? "max-w-2xl text-2xl sm:text-3xl md:text-4xl line-clamp-2"
              : variant === "compact"
                ? "line-clamp-2 text-sm sm:text-base lg:text-lg"
                : "line-clamp-2 text-lg sm:text-xl lg:text-2xl"
          }`}
        >
          {title}
        </h2>

        {/* Description */}
        {large &&
          (article.heroSubtitle ||
            article.excerpt ||
            article.summary) && (
            <p className="mt-3 max-w-xl line-clamp-2 text-sm leading-relaxed text-white/75 sm:text-base">
              {article.heroSubtitle ||
                article.excerpt ||
                article.summary}
            </p>
          )}

        {/* Article Meta */}
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] font-medium text-white/75">
          {article.authorName && (
            <span className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-accent" />
              {article.authorName}
            </span>
          )}

          {article.publishedAt && (
            <span>
              {formatArticleDate(article.publishedAt)}
            </span>
          )}

          {article.readingTime && (
            <span className="flex items-center gap-1">
              <Clock3 className="size-3 text-accent" />
              {article.readingTime} min read
            </span>
          )}
        </div>
      </div>

      {/* Animated Brand Accent */}
      <div className="absolute inset-x-0 bottom-0 z-20 h-1 origin-left scale-x-0 bg-gradient-to-r from-accent to-primary transition-transform duration-500 group-hover:scale-x-100" />
    </Link>
  );
}

// ─── Main Featured News Grid ─────────────────────────────────

export function FeaturedNewsGrid({
  articles = [],
  showBreadcrumb = false,
  heading = "Featured Stories",
}: FeaturedNewsGridProps) {
  const featured = articles.slice(0, 5);

  if (featured.length === 0) return null;

  return (
    <section className="featured-news-grid py-4 ">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        {showBreadcrumb && <Breadcrumb />}

        {/* Section Header */}
        <div className="mb-6 flex items-end justify-between gap-4 border-b border-border pb-4 md:mb-7">

          <div className="flex items-center gap-3.5">
            {/* Brand Accent */}
            <div className="h-14 w-1 shrink-0 rounded-md bg-accent" />

            <div>
              <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-accent">
                Editor&apos;s Selection
              </p>

              <h2 className="text-3xl font-black leading-tight tracking-tight text-primary sm:text-3xl md:text-5xl ">
                {heading}
              </h2>
            </div>
          </div>

          {/* View All */}
          <Link
            href="/articles"
            className="group inline-flex shrink-0 items-center gap-2 rounded-sm border border-primary/20 bg-primary/5 px-3 py-2.5 text-xs font-bold text-primary transition-all duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground sm:px-4"
          >
            <span>View All Stories</span>
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* One Article */}
        {featured.length === 1 && (
          <div className="h-[420px] md:h-[520px]">
            <FeaturedCard
              article={featured[0]}
              large
              priority
            />
          </div>
        )}

        {/* Two Articles */}
        {featured.length === 2 && (
          <div className="grid grid-cols-1 gap-3 md:h-[460px] md:grid-cols-2">
            <FeaturedCard
              article={featured[0]}
              large
              priority
            />

            <FeaturedCard
              article={featured[1]}
              priority
            />
          </div>
        )}

        {/* Three to Five Articles */}
        {featured.length >= 3 && (
          <div className="grid grid-cols-1 gap-3 md:h-[540px] md:grid-cols-12 md:grid-rows-2 lg:h-[580px]">

            {/* Main Featured Story */}
            <div className="md:col-span-6 md:row-span-2">
              <FeaturedCard
                article={featured[0]}
                large
                priority
              />
            </div>

            {/* Secondary Featured Story */}
            <div className="md:col-span-6 md:row-span-1">
              <FeaturedCard
                article={featured[1]}
                priority
              />
            </div>

            {/* Supporting Stories */}
            <div
              className={`grid gap-3 md:col-span-6 md:row-span-1 ${
                featured.length >= 5
                  ? "grid-cols-2 "
                  : featured.length === 3
                    ? "grid-cols-2"
                    : "grid-cols-1"
              }`}
            >
              {featured[2] && (
                <FeaturedCard
                  article={featured[2]}
                  variant="compact"
                />
              )}

              {featured[3] && (
                <FeaturedCard
                  article={featured[3]}
                  variant="compact"
                />
              )}

             
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
