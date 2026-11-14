import Image from "next/image";
import Link from "next/link";
import {
  ExternalLink,
  Flame,
  Globe,
  Hash,
  Info,
  Lightbulb,
  Link2,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { RichText } from "@/components/ui/rich-text";
import { InArticleEditorialAd } from "./article-ads";
import { ArticleData } from "./article-types";
import { TocHeading } from "./article-toc";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

/**
 * Extracts h2 and h3 headings from HTML string
 */
export function extractHeadingsFromHtml(html?: string): TocHeading[] {
  if (!html) return [];
  const regex = /<h([2-3])[^>]*>(.*?)<\/h\1>/gi;
  const items: TocHeading[] = [];
  let match;
  let index = 1;

  while ((match = regex.exec(html)) !== null) {
    const level = parseInt(match[1], 10);
    const text = match[2].replace(/<[^>]+>/g, "").trim();
    if (text) {
      const id = slugify(text) || `section-${index++}`;
      items.push({ id, text, level });
    }
  }

  return items;
}

/**
 * Injects anchor IDs into h2 and h3 elements for smooth TOC scrolling
 */
export function enrichArticleHtml(html?: string): string {
  if (!html) return "";
  let counter = 1;

  return html.replace(
    /<h([2-3])([^>]*)>(.*?)<\/h\1>/gi,
    (match, level, attrs, text) => {
      // If an id attribute already exists, do not overwrite
      if (/id=["'][^"']+["']/.test(attrs)) {
        return match;
      }
      const cleanText = text.replace(/<[^>]+>/g, "").trim();
      const id = slugify(cleanText) || `section-${counter++}`;
      return `<h${level}${attrs} id="${id}" class="scroll-mt-28">${text}</h${level}>`;
    }
  );
}

export function ArticleBody({ article }: { article: ArticleData }) {
  const gallery = (article.gallery ?? [])
    .filter((g) => g.mediaUrl)
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));

  const links = (article.usefulLinks ?? [])
    .filter((l) => l.label && l.url)
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));

  const processedContent = enrichArticleHtml(article.description);
  const keywords = article.keywords || [];

  return (
    <div id="article-main-content" className="space-y-10">
      {/* 1. Executive Summary / Newspaper Key Takeaways Box */}
      {(article.summary || article.excerpt) && (
        <div className="relative overflow-hidden rounded-xl border-l-4 border-accent bg-accent/5 p-5 sm:p-6 text-foreground">
          <div className="mb-2.5 flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-accent">
            <Lightbulb className="size-4" />
            <span>Executive Brief &amp; Key Takeaways</span>
          </div>
          <p className="text-sm font-medium leading-relaxed sm:text-base text-foreground/90">
            {article.summary || article.excerpt}
          </p>
        </div>
      )}

      {/* 2. Primary Article Rich Content */}
      <div className="prose prose-neutral dark:prose-invert max-w-none text-foreground/90">
        <RichText content={processedContent} />
      </div>

      {/* 3. In-Article Newspaper Sponsor Banner */}
      <InArticleEditorialAd />

      {/* 4. Article Tags / Keywords */}
      {keywords.length > 0 && (
        <div className="border-t border-border/70 pt-6">
          <div className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
            <Hash className="size-3.5 text-accent" />
            <span>Article Topics &amp; Themes</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {keywords.map((tag, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1 rounded-md border border-border/70 bg-secondary/50 px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-primary hover:bg-primary/5 hover:text-primary"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* 5. Gallery Section with landmark ID */}
      {gallery.length > 0 && (
        <section
          id="gallery-section"
          className="scroll-mt-28 border-t border-border/70 pt-10"
        >
          <div className="mb-6 flex items-center justify-between">
            <div>
              <div className="mb-1 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-accent">
                
                <span>Media Showcase</span>
              </div>
              <h2 className="text-xl font-black tracking-tight text-primary sm:text-2xl">
                Project &amp; Construction Gallery
              </h2>
            </div>
            <span className="text-xs font-semibold text-muted-foreground">
              {gallery.length} {gallery.length === 1 ? "Item" : "Items"}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((item, i) =>
              item.mediaType === "video" ? (
                <div
                  key={i}
                  className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-black shadow-xs"
                >
                  <video
                    src={item.mediaUrl}
                    controls
                    className="h-full w-full object-cover"
                    poster={undefined}
                  />
                  {item.caption && (
                    <p className="absolute bottom-0 left-0 right-0 bg-black/75 px-3 py-1.5 text-xs text-white">
                      {item.caption}
                    </p>
                  )}
                </div>
              ) : (
                <figure
                  key={i}
                  className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-border/80 bg-muted shadow-xs"
                >
                  <Image
                    src={item.mediaUrl}
                    alt={item.altText || item.caption || article.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {item.caption && (
                    <figcaption className="absolute bottom-0 left-0 right-0 bg-black/75 px-3 py-1.5 text-xs text-white backdrop-blur-xs">
                      {item.caption}
                    </figcaption>
                  )}
                </figure>
              )
            )}
          </div>
        </section>
      )}

      {/* 6. Useful Links / Resources with landmark ID */}
      {links.length > 0 && (
        <section
          id="resources-section"
          className="scroll-mt-28 rounded-xl border border-border/80 bg-card p-6 shadow-xs"
        >
          <div className="mb-4 flex items-center gap-2 text-primary">
            <Link2 className="size-5 text-accent" />
            <h2 className="text-base font-black uppercase tracking-wider">
              References, Codes &amp; External Links
            </h2>
          </div>

          <ul className="divide-y divide-border/60">
            {links.map((link, i) => (
              <li key={i} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <a
                      href={link.url}
                      target={link.isExternal ? "_blank" : undefined}
                      rel={link.isExternal ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-primary transition-colors hover:text-accent hover:underline"
                    >
                      <span>{link.label}</span>
                      {link.isExternal && <ExternalLink className="size-3.5 shrink-0" />}
                    </a>
                    {link.description && (
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {link.description}
                      </p>
                    )}
                  </div>
                  <span className="shrink-0 rounded-xs bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                    Link
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
