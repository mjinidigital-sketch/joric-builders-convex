import type { Doc, Id } from "@/convex/_generated/dataModel";

export type ArticleData = Doc<"articles"> & {
  categoryName?: string;
  categorySlug?: string;
};

export type ArticleCategory = {
  _id: Id<"categories">;
  name: string;
  slug?: string;
  description?: string;
};

export function formatArticleDate(ts?: number) {
  if (!ts) return "";
  return new Date(ts).toLocaleDateString("en-KE", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function articleUrl(article: { slug: string }) {
  return `/articles/${article.slug}`;
}

export function categoryColor(_category?: string): string {
  return "bg-accent text-accent-foreground";
}
