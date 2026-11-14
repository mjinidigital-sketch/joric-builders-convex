
"use client";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Flame,
  FolderOpen,
  Newspaper,
  TrendingUp,
} from "lucide-react";

import {
  ArticleCategory,
  ArticleData,
  articleUrl,
  categoryColor,
  formatArticleDate,
} from "./article-types";

export { categoryColor };

// ─── Shared Helpers ───────────────────────────────────────────

function getArticleImage(article: ArticleData) {
  return article.coverImage || article.heroMediaUrl || null;
}

function getArticleTitle(article: ArticleData) {
  return article.heroTitle || article.title;
}

function getArticleDescription(article: ArticleData) {
  return article.heroSubtitle || article.excerpt || article.summary || "";
}

function ArticleCategoryLabel({
  name,
}: {
  name?: string;
}) {
  if (!name) return null;

  return (
    <span className="inline-flex w-fit items-center gap-1.5 rounded-sm bg-primary px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
      <FolderOpen className="size-3" />
      {name}
    </span>
  );
}

function ArticleMeta({
  article,
  light = false,
}: {
  article: ArticleData;
  light?: boolean;
}) {
  return (
    <div
      className={`flex flex-wrap items-center gap-x-3 gap-y-2 text-xs ${
        light ? "text-white/70" : "text-muted-foreground"
      }`}
    >
      {article.publishedAt && (
        <span className="inline-flex items-center gap-1.5">
          <CalendarDays className="size-3.5" />
          {formatArticleDate(article.publishedAt)}
        </span>
      )}

      {/* {article.readingTime && (
        <span className="inline-flex items-center gap-1.5">
          <Clock3 className="size-3.5" />
          {article.readingTime} min read
        </span>
      )} */}
    </div>
  );
}

// ─── Article Card ─────────────────────────────────────────────

export function ArticleCard({
  article,
}: {
  article: ArticleData;
}) {
  const image = getArticleImage(article);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-md border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5">

      {/* Image */}
      <Link
        href={articleUrl(article)}
        className="relative block aspect-[16/10] overflow-hidden bg-muted"
      >
        {image ? (
          <Image
            src={image}
            alt={article.coverImageAlt || article.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary to-accent">
            <Newspaper className="size-12 text-primary-foreground/50" />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-60 transition-opacity group-hover:opacity-100" />

        {article.isFeatured && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-sm bg-accent px-2.5 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-accent-foreground">
            <Flame className="size-3" />
            Featured
          </span>
        )}

        <div className="absolute bottom-3 right-3 flex size-9 translate-y-2 items-center justify-center rounded-full bg-primary text-primary-foreground opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="size-4" />
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">

        {article.categoryName && (
          <div className="mb-3">
            <ArticleCategoryLabel name={article.categoryName} />
          </div>
        )}

        <h3 className="line-clamp-2 text-lg font-extrabold leading-snug tracking-tight text-primary transition-colors group-hover:text-accent sm:text-xl">
          <Link href={articleUrl(article)}>
            {getArticleTitle(article)}
          </Link>
        </h3>

        {getArticleDescription(article) && (
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {getArticleDescription(article)}
          </p>
        )}

        <div className="mt-auto pt-5">
          <div className="border-t border-border pt-4">
            <ArticleMeta article={article} />

            <Link
              href={articleUrl(article)}
              className="mt-4 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-accent border border-accent px-4 py-2 transition-colors hover:text-accent"
            >
              Read Article
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>

      <div className="h-1 origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
    </article>
  );
}

// ─── Article List Row ─────────────────────────────────────────

export function ArticleListRow({
  article,
}: {
  article: ArticleData;
}) {
  const image = getArticleImage(article);

  return (
    <article className="group flex flex-col gap-4 py-6 first:pt-2 last:pb-2 sm:flex-row sm:gap-6">

      {/* Thumbnail */}
      <Link
        href={articleUrl(article)}
        className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden rounded-lg bg-muted sm:aspect-[4/3] sm:w-44 md:w-52"
      >
        {image ? (
          <Image
            src={image}
            alt={article.coverImageAlt || article.title}
            fill
            sizes="(max-width: 640px) 100vw, 208px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary to-accent">
            <Newspaper className="size-9 text-primary-foreground/50" />
          </div>
        )}
      </Link>

      {/* Details */}
      <div className="flex min-w-0 flex-1 flex-col">

        <div className="mb-2 flex flex-wrap items-center gap-2">
          {article.categoryName && (
            <ArticleCategoryLabel name={article.categoryName} />
          )}

          {article.isFeatured && (
            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-accent">
              <Flame className="size-3" />
              Featured
            </span>
          )}
        </div>

        <h3 className="line-clamp-2 text-lg font-extrabold leading-snug tracking-tight text-primary transition-colors group-hover:text-accent md:text-xl">
          <Link href={articleUrl(article)}>
            {getArticleTitle(article)}
          </Link>
        </h3>

        {getArticleDescription(article) && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {getArticleDescription(article)}
          </p>
        )}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
          <div className="flex flex-wrap items-center gap-3">
            {article.authorName && (
              <span className="text-xs font-semibold text-foreground">
                {article.authorName}
              </span>
            )}

            <ArticleMeta article={article} />
          </div>

       <Link
  href={articleUrl(article)}
  aria-label={`Read article: ${article.title}`}
  className="group inline-flex shrink-0 items-center gap-2 rounded-lg border border-accent bg-accent/1- px-4 py-2 text-sm font-semibold text-accent shadow-sm transition-all duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
>
  <span>Read Article</span>
  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
</Link>
        </div>
      </div>
    </article>
  );
}

// ─── Breaking News Card ───────────────────────────────────────

export function BreakingNewsCard({
  article,
}: {
  article: ArticleData;
}) {
  const image = getArticleImage(article);

  return (
    <article className="group overflow-hidden rounded-lg border border-accent/25 bg-card transition-all duration-300 hover:border-accent/50 hover:shadow-lg">

      {/* Heading */}
      <div className="flex items-center gap-2 border-b border-accent/20 bg-accent/10 px-4 py-3">
        <span className="flex size-7 items-center justify-center rounded-full bg-accent text-accent-foreground">
          <Flame className="size-4" />
        </span>

        <span className="text-xs font-extrabold uppercase tracking-widest text-primary">
          Breaking News
        </span>

        <span className="ml-auto size-2 animate-pulse rounded-full bg-accent" />
      </div>

      {/* Image */}
      {image && (
        <Link
          href={articleUrl(article)}
          className="relative block aspect-[16/9] overflow-hidden bg-muted"
        >
          <Image
            src={image}
            alt={article.coverImageAlt || article.title}
            fill
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
      )}

      {/* Content */}
      <div className="p-4">
        {article.categoryName && (
          <div className="mb-2">
            <ArticleCategoryLabel name={article.categoryName} />
          </div>
        )}

        <h3 className="text-base font-extrabold leading-snug text-primary transition-colors group-hover:text-accent">
          <Link href={articleUrl(article)}>
            {getArticleTitle(article)}
          </Link>
        </h3>

        {getArticleDescription(article) && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {getArticleDescription(article)}
          </p>
        )}

        <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
          <ArticleMeta article={article} />

          <Link
            href={articleUrl(article)}
            className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-accent"
          >
            Read
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

// ─── Trending Articles Card ───────────────────────────────────

export function TrendingArticlesCard({
  articles,
}: {
  articles: ArticleData[];
}) {
  if (!articles?.length) return null;

  return (
    <div className="overflow-hidden rounded-lg">

      {articles.map((article, index) => {
        const image = getArticleImage(article);

        return (
          <article
            key={article._id}
            className="group flex gap-3 border-b border-border p-3 last:border-b-0 transition-colors hover:bg-primary/[0.035]"
          >

            {/* Rank */}
            <div className="flex w-7 shrink-0 flex-col items-center pt-1">
              <span
                className={`text-xl font-black tabular-nums ${
                  index === 0
                    ? "text-accent"
                    : "text-muted-foreground/40"
                }`}
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              {index === 0 && (
                <TrendingUp className="mt-1 size-3.5 text-accent" />
              )}
            </div>

            {/* Image */}
            <Link
              href={articleUrl(article)}
              className="relative size-[76px] shrink-0 overflow-hidden rounded-md bg-muted"
            >
              {image ? (
                <Image
                  src={image}
                  alt={article.coverImageAlt || article.title}
                  fill
                  sizes="76px"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-gradient-to-br from-primary to-accent">
                  <Newspaper className="size-6 text-primary-foreground/60" />
                </div>
              )}
            </Link>

            {/* Text */}
            <div className="min-w-0 flex-1">
              {article.categoryName && (
                <p className="mb-1 text-[9px] font-extrabold uppercase tracking-widest text-accent">
                  {article.categoryName}
                </p>
              )}

              <h4 className="line-clamp-2 text-sm font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
                <Link href={articleUrl(article)}>
                  {getArticleTitle(article)}
                </Link>
              </h4>

              <div className="mt-2">
                <ArticleMeta article={article} />
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

// ─── Category Card ────────────────────────────────────────────

export function CategoryCard({
  category,
  count,
}: {
  category: ArticleCategory;
  count: number;
}) {
  // Access optional display fields without assuming the
  // complete ArticleCategory schema.
  const data = category as unknown as Record<string, unknown>;

  const name =
    typeof data.name === "string"
      ? data.name
      : typeof data.title === "string"
        ? data.title
        : "Category";

  const description =
    typeof data.description === "string"
      ? data.description
      : "";

  const image =
    typeof data.image === "string"
      ? data.image
      : typeof data.coverImage === "string"
        ? data.coverImage
        : null;

  const href = `/articles?category=${encodeURIComponent(name)}`;

  return (
    <Link
      href={href}
      className="group relative flex min-h-[112px] items-center gap-4 overflow-hidden rounded-lg border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
    >
      {/* Thumbnail */}
      <div className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-md bg-primary/90 text-white   transition-colors group-hover:bg-accent group-hover:text-primary-foreground">
        {image ? (
          <Image
            src={image}
            alt={name}
            fill
            sizes="56px"
            className="object-cover"
          />
        ) : (
          <Newspaper className="size-6" />
        )}
      </div>

      {/* Information */}
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-extrabold text-primary transition-colors group-hover:text-accent">
          {name}
        </h3>

        {description && (
          <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">
            {description}
          </p>
        )}

        <p className="mt-1.5 text-[11px] font-semibold text-accent">
          {count} {count === 1 ? "Article" : "Articles"}
        </p>
      </div>

      {/* Arrow */}
      <div className="flex bg-accent size-8 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground transition-all group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
        <ArrowUpRight className="size-4 text-white" />
      </div>

      {/* Accent hover line */}
      <div className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 bg-gradient-to-r from-accent to-primary transition-transform duration-300 group-hover:scale-x-100" />
    </Link>
  );
}
