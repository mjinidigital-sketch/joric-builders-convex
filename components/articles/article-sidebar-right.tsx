"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Sparkles,
  TrendingUp,
  UserCheck,
} from "lucide-react";

import { ArticleToc, TocHeading } from "./article-toc";
import { BuildingGuideAd, RightSidebarAd } from "./article-ads";
import { ArticleData, articleUrl } from "./article-types";

interface ArticleSidebarRightProps {
  article: ArticleData;
  url: string;
  headings?: TocHeading[];
  readingTime?: number;
  trendingArticles?: ArticleData[];
}

export function ArticleSidebarRight({
  article,
  url,
  headings = [],
  readingTime,
  trendingArticles = [],
}: ArticleSidebarRightProps) {
  const authorName = article.authorName || "Joric Editorial Board";
  const authorRole = "Senior Construction Advisor";
  const authorInitials = authorName
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <aside className="space-y-6">
      {/* 1. Content Navigation / Table of Contents (All Titles / Headings) */}
      <ArticleToc headings={headings} readingTime={readingTime} />

      {/* 2. Author / User Profile Card */}
      <section className="rounded-xl border border-border/80 bg-card p-4 sm:p-5 shadow-xs">
        <div className="mb-3 flex items-center justify-between border-b border-border/70 pb-2.5">
          <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-accent">
          
            <span>Editorial Byline</span>
          </div>
       
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-black text-white ring-2 ring-accent/30 shadow-xs">
            {authorInitials}
            <span className="absolute bottom-0 right-0 size-3 rounded-full border-2 border-card bg-emerald-500" />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="truncate text-sm font-black text-primary">
              {authorName}
            </h3>
            <p className="truncate text-[11px] font-semibold text-accent">
              {authorRole}
            </p>
            <div className="mt-0.5 flex items-center gap-1 text-[10px] text-muted-foreground">
              <MapPin className="size-2.5" />
              <span>Nairobi, Kenya</span>
            </div>
          </div>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Contributing technical analysis on structural engineering, NCA standards, construction costing, and building innovations across East Africa.
        </p>

        <div className="mt-4 border-t border-border/70 pt-3 flex items-center justify-between">
     
          <span className="text-[10px] font-medium text-muted-foreground">
            Joric Editorial
          </span>
        </div>
      </section>

      {/* 4. Commercial Showcase Ad
      <RightSidebarAd /> */}

      {/* 5. Trending / Editor's Selection Stories */}
      {trendingArticles.length > 0 && (
        <section className="overflow-hidden rounded-xl border border-border/80 bg-card shadow-xs">
          <div className="border-b border-border/70 p-4 sm:p-5">
            <div className="mb-1.5 flex items-center gap-2">
              <span className="h-1 w-6 rounded-full bg-accent" />
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
                Editor&apos;s Selection
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <h2 className="text-base font-extrabold tracking-tight text-primary">
                Trending <span className="text-accent">Insights</span>
              </h2>

              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <TrendingUp className="size-4 text-accent" />
              </div>
            </div>
          </div>

          <div className="divide-y divide-border/60 px-4 sm:px-5">
            {trendingArticles.slice(0, 4).map((trend, index) => (
              <Link
                key={trend._id}
                href={articleUrl(trend)}
                className="group flex items-start gap-3 py-3.5 transition-colors"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-[11px] font-extrabold tabular-nums text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="min-w-0 flex-1">
                  <h3 className="line-clamp-2 text-xs font-bold leading-snug text-foreground transition-colors duration-200 group-hover:text-primary">
                    {trend.title}
                  </h3>

                  {trend.categoryName && (
                    <div className="mt-1 flex items-center gap-1.5">
                      <span className="size-1 rounded-full bg-accent" />
                      <span className="truncate text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        {trend.categoryName}
                      </span>
                    </div>
                  )}
                </div>

                <ArrowUpRight className="mt-0.5 size-3.5 shrink-0 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
              </Link>
            ))}
          </div>

          <div className="border-t border-border/70 bg-muted/20 px-4 py-3">
            <Link
              href="/articles"
              className="group inline-flex items-center gap-1.5 text-xs font-bold text-primary transition-colors hover:text-accent"
            >
              <span>Explore all articles</span>
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </section>
      )}

      {/* 6. Building Guide Lead Magnet Ad */}
      <BuildingGuideAd />
    </aside>
  );
}
