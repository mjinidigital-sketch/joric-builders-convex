"use client";

import { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Search,
  Tag,
  CalendarDays,
  Clock3,
  MapPin,
  Building2,
  Newspaper,
  Wrench,
  ArrowRight,
  ExternalLink,
  Layers,
  Sparkles,
} from "lucide-react";

export interface SearchResultItem {
  _id: string;
  type: "service" | "project" | "article";
  title: string;
  slug: string;
  summary: string;
  excerpt?: string;
  keywords?: string[];
  categoryId?: string;
  categoryName?: string;
  category?: string;
  isFeatured?: boolean;
  heroImage?: string;
  heroMediaType?: string;
  areaServed?: string;
  publishedAt?: number;
  authorId?: string;
  readingTime?: number;
}

interface SearchResultsProps {
  results: SearchResultItem[];
  query: string;
  totalCount: number;
}

export default function SearchResults({
  results,
  query,
  totalCount,
}: SearchResultsProps) {
  const [activeTab, setActiveTab] = useState<"all" | "service" | "project" | "article">("all");

  const services = results.filter((r) => r.type === "service");
  const projects = results.filter((r) => r.type === "project");
  const articles = results.filter((r) => r.type === "article");

  const filteredResults =
    activeTab === "all"
      ? results
      : results.filter((r) => r.type === activeTab);

  if (totalCount === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-card/50 p-12 text-center">
        <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
          <Search className="size-6" />
        </div>
        <h3 className="text-xl font-bold text-foreground">
          No results found for &ldquo;{query}&rdquo;
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          We couldn&apos;t find any services, projects, or articles matching your
          search. Try different keywords or browse our sections below.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button
            render={<Link href="/services" />}
            nativeButton={false}
            variant="default"
            size="sm"
          >
            <Wrench className="mr-1.5 size-4" />
            Browse Services
          </Button>
          <Button
            render={<Link href="/projects" />}
            nativeButton={false}
            variant="outline"
            size="sm"
          >
            <Building2 className="mr-1.5 size-4" />
            View Projects
          </Button>
          <Button
            render={<Link href="/articles" />}
            nativeButton={false}
            variant="outline"
            size="sm"
          >
            <Newspaper className="mr-1.5 size-4" />
            Read Articles
          </Button>
        </div>
      </div>
    );
  }

  const getItemLink = (item: SearchResultItem) => {
    switch (item.type) {
      case "service":
        return `/services/${item.slug}`;
      case "project":
        return `/projects/${item.slug}`;
      case "article":
        return `/articles/${item.slug}`;
      default:
        return "/";
    }
  };

  const getActionLabel = (type: "service" | "project" | "article") => {
    switch (type) {
      case "service":
        return "Explore Service";
      case "project":
        return "View Case Study";
      case "article":
        return "Read Article";
    }
  };

  const getTypeBadge = (type: "service" | "project" | "article", categoryName?: string) => {
    switch (type) {
      case "service":
        return (
          <span className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-800 dark:border-sky-800/40 dark:bg-sky-950/50 dark:text-sky-300">
            <Wrench className="size-3" />
            {categoryName || "Service"}
          </span>
        );
      case "project":
        return (
          <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800 dark:border-amber-800/40 dark:bg-amber-950/50 dark:text-amber-300">
            <Building2 className="size-3" />
            {categoryName || "Project"}
          </span>
        );
      case "article":
        return (
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:border-emerald-800/40 dark:bg-emerald-950/50 dark:text-emerald-300">
            <Newspaper className="size-3" />
            {categoryName || "Article"}
          </span>
        );
    }
  };

  const renderFallbackIcon = (type: "service" | "project" | "article") => {
    switch (type) {
      case "service":
        return <Wrench className="size-8 text-primary/40" />;
      case "project":
        return <Building2 className="size-8 text-[#F88711]/40" />;
      case "article":
        return <Newspaper className="size-8 text-emerald-600/40" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* ── Category Filter Tabs ─────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border pb-4">
        <button
          onClick={() => setActiveTab("all")}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
            activeTab === "all"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
          }`}
        >
          <Layers className="size-3.5" />
          All Results
          <span
            className={`ml-1 rounded-full px-1.5 py-0.2 text-[10px] ${
              activeTab === "all"
                ? "bg-white/20 text-white"
                : "bg-background text-foreground"
            }`}
          >
            {results.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab("service")}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
            activeTab === "service"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
          }`}
        >
          <Wrench className="size-3.5" />
          Services
          <span
            className={`ml-1 rounded-full px-1.5 py-0.2 text-[10px] ${
              activeTab === "service"
                ? "bg-white/20 text-white"
                : "bg-background text-foreground"
            }`}
          >
            {services.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab("project")}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
            activeTab === "project"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
          }`}
        >
          <Building2 className="size-3.5" />
          Projects
          <span
            className={`ml-1 rounded-full px-1.5 py-0.2 text-[10px] ${
              activeTab === "project"
                ? "bg-white/20 text-white"
                : "bg-background text-foreground"
            }`}
          >
            {projects.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab("article")}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
            activeTab === "article"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
          }`}
        >
          <Newspaper className="size-3.5" />
          Articles
          <span
            className={`ml-1 rounded-full px-1.5 py-0.2 text-[10px] ${
              activeTab === "article"
                ? "bg-white/20 text-white"
                : "bg-background text-foreground"
            }`}
          >
            {articles.length}
          </span>
        </button>
      </div>

      {/* ── Results List ─────────────────────────────────────────── */}
      {filteredResults.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-8 text-center text-muted-foreground">
          <p className="text-sm font-medium">
            No matching {activeTab}s found for &ldquo;{query}&rdquo;.
          </p>
          <Button
            variant="link"
            size="sm"
            onClick={() => setActiveTab("all")}
            className="mt-2 text-primary"
          >
            Show all {results.length} results
          </Button>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredResults.map((item) => {
            const link = getItemLink(item);
            const actionText = getActionLabel(item.type);

            return (
              <Card
                key={`${item.type}-${item._id}`}
                className="group relative overflow-hidden rounded-xl border border-border bg-card transition-all duration-200 hover:border-primary/50 hover:shadow-md"
              >
                <CardContent className="p-5 sm:p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    {/* Content Column */}
                    <div className="min-w-0 flex-1">
                      {/* Category & Status Badges */}
                      <div className="mb-2.5 flex flex-wrap items-center gap-2">
                        {getTypeBadge(item.type, item.categoryName || item.category)}

                        {item.isFeatured && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#F88711]/15 px-2 py-0.5 text-[11px] font-bold text-[#F88711]">
                            <Sparkles className="size-3" />
                            Featured
                          </span>
                        )}
                      </div>

                      {/* Title */}
                      <Link
                        href={link}
                        className="group/title inline-block text-lg font-bold text-foreground transition-colors hover:text-primary sm:text-xl"
                      >
                        <span className="line-clamp-2">{item.title}</span>
                      </Link>

                      {/* Excerpt / Summary */}
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                        {item.excerpt || item.summary}
                      </p>

                      {/* Keywords / Tags */}
                      {item.keywords && item.keywords.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {item.keywords.slice(0, 4).map((kw) => (
                            <span
                              key={kw}
                              className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                            >
                              <Tag className="mr-1 size-2.5 opacity-60" />
                              {kw}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Metadata row */}
                      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                        {item.type === "article" && item.publishedAt && (
                          <span className="flex items-center gap-1.5">
                            <CalendarDays className="size-3.5 text-primary" />
                            {new Date(item.publishedAt).toLocaleDateString("en-KE", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </span>
                        )}

                        {item.type === "article" && item.readingTime && (
                          <span className="flex items-center gap-1.5">
                            <Clock3 className="size-3.5 text-primary" />
                            {item.readingTime} min read
                          </span>
                        )}

                        {item.type === "project" && item.areaServed && (
                          <span className="flex items-center gap-1.5">
                            <MapPin className="size-3.5 text-[#F88711]" />
                            {item.areaServed}
                          </span>
                        )}

                        {/* Direct action link */}
                        <Link
                          href={link}
                          className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-primary transition-transform group-hover:translate-x-0.5"
                        >
                          {actionText}
                          <ArrowRight className="size-3.5" />
                        </Link>
                      </div>
                    </div>

                    {/* Image / Thumbnail Column */}
                    <Link
                      href={link}
                      className="relative block h-40 w-full shrink-0 overflow-hidden rounded-lg bg-muted sm:h-28 sm:w-36"
                    >
                      {item.heroImage ? (
                        <img
                          src={item.heroImage}
                          alt={item.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/5 to-primary/15">
                          {renderFallbackIcon(item.type)}
                        </div>
                      )}
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
