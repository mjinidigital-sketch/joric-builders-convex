"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { ArrowRight, Newspaper, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { ArticleCard } from "./articles/article-cards";
import type { ArticleCategory, ArticleData } from "./articles/article-types";

interface ArticlesCardsProps {
  limit?: number;
  showCategoryFilter?: boolean;
  showSearch?: boolean;
  title?: string;
  subtitle?: string;
}

export function ArticlesCards({
  limit = 6,
  showCategoryFilter = true,
  showSearch = true,
  title = "Latest",
  subtitle = "Construction articles, industry insights and practical building guides from the Joric Builders team.",
}: ArticlesCardsProps) {
  const router = useRouter();
  const articles = useQuery(api.articles.listPublished, { limit: 50 });
  const categories = useQuery(api.categories.list, { type: "article" });

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const data = (articles ?? []) as unknown as ArticleData[];
  const cats = ((categories ?? []) as ArticleCategory[]).filter(
    (c) => (c as { isActive?: boolean }).isActive !== false
  );

  const filtered = data.filter((a) => {
    if (selectedCategory !== "all" && a.categoryId !== selectedCategory)
      return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        a.title.toLowerCase().includes(q) ||
        (a.summary || "").toLowerCase().includes(q) ||
        (a.categoryName || "").toLowerCase().includes(q)
      );
    }
    return true;
  });

  const visible = filtered.slice(0, limit);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      const params = new URLSearchParams();
      params.set("q", searchQuery.trim());
      router.push(`/articles?${params.toString()}`);
    } else {
      router.push("/articles");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <section className="container mx-auto space-y-8 px-4 py-16 md:px-6 lg:py-24">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <Badge variant="secondary" className="gap-1.5">
            <Newspaper className="size-3.5" /> Journal
          </Badge>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl text-primary">
            {title} <span className="text-accent">Articles</span>
          </h2>
          <p className="max-w-xl text-muted-foreground">{subtitle}</p>
        </div>
        <Button
          variant="default"
          className="w-fit gap-2"
          render={<Link href="/articles" />}
          nativeButton={false}
        >
          View All Articles
          <ArrowRight className="size-4" />
        </Button>
      </div>

      {/* Filters */}
      {(showCategoryFilter || showSearch) && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {showCategoryFilter && cats.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedCategory === "all"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                All Topics
              </button>
              {cats.map((c) => (
                <button
                  key={c._id}
                  onClick={() => setSelectedCategory(c._id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                    selectedCategory === c._id
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          )}
          {showSearch && (
            <div className="relative w-full sm:ml-auto sm:max-w-xs">
              <Search className="text-muted-foreground absolute top-2.5 left-2.5 h-4 w-4" />
              <Input
                placeholder="Search articles..."
                className="pl-9 pr-20"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <Button
                type="button"
                size="sm"
                variant="ghost"
                className="absolute right-1 top-1 h-7 px-2 text-xs"
                onClick={handleSearch}
              >
                Search
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Grid */}
      {visible.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((article) => (
            <ArticleCard key={article._id} article={article} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed py-16 text-center">
          <Newspaper className="mx-auto mb-3 size-10 text-muted-foreground" />
          <p className="font-medium">No articles found</p>
          <p className="text-sm text-muted-foreground">
            Try a different topic or search term.
          </p>
        </div>
      )}
    </section>
  );
}
