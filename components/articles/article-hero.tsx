import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CalendarDays,
  Camera,
  CheckCircle2,
  CheckSquare2,
  Clock3,
  HardHat,
  PhoneCall,
  Play,
  
  User,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SocialShare } from "./social-share";
import {
  ArticleData,
  articleUrl,
  categoryColor,
  formatArticleDate,
} from "./article-types";

export function ArticleHero({ article }: { article: ArticleData }) {
  const isVideo = article.heroMediaType === "video" && article.heroMediaUrl;
  const image =
    article.heroMediaType === "image"
      ? article.heroMediaUrl || article.coverImage
      : article.coverImage || article.heroMediaUrl;
  const url = articleUrl(article);

  const authorName = article.authorName || "Joric Editorial Board";
  const authorInitials = authorName
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <section className="border-b border-border/80 bg-background pt-6 pb-10 sm:pt-8 sm:pb-12">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        {/* Navigation & Category Tagline */}
       

        {/* Main Article Title */}
        <h1 className="text-2xl font-black leading-tight tracking-tight text-primary sm:text-4xl lg:text-5xl max-w-5xl">
          {article.heroTitle || article.title}
        </h1>

        {/* Subtitle / Article Deck */}
        {(article.heroSubtitle || article.heroDescription || article.summary) && (
          <p className="mt-3.5 max-w-4xl text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg font-normal">
            {article.heroSubtitle || article.heroDescription || article.summary}
          </p>
        )}

        {/* Byline & Article Metadata Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-border/70 py-3.5">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
            {/* Author */}
            <div className="flex items-center gap-2">
              <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-black text-white">
                {authorInitials}
              </div>
              <span className="font-bold text-foreground">
                By {authorName}
              </span>
            </div>

            <span className="hidden text-border sm:inline">•</span>

            {/* Published Date */}
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="size-3.5 text-accent" />
              {article.publishedAt
                ? formatArticleDate(article.publishedAt)
                : "Recent Edition"}
            </span>

            {/* Reading Time */}
            {article.readingTime ? (
              <>
                <span className="hidden text-border sm:inline">•</span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-accent">
                  <Clock3 className="size-3.5" />
                  {article.readingTime} min read
                </span>
              </>
            ) : null}

            {isVideo && (
              <>
                <span className="hidden text-border sm:inline">•</span>
                <span className="inline-flex items-center gap-1 font-semibold text-primary">
                  <Play className="size-3.5 text-accent" /> Video Story
                </span>
              </>
            )}
          </div>

          <div className="shrink-0 flex items-center gap-2 text-xs font-semibold text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span>Nairobi Edition</span>
          </div>
        </div>

        {/* ────────────────────────────────────────────────────────
            SPLIT HERO MEDIA GRID: Smaller Image + Social Share Aside
           ──────────────────────────────────────────────────────── */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 xl:gap-8 items-stretch">
          {/* Main Column: Smaller, Contained Image */}
          <div className="lg:col-span-8 xl:col-span-8">
            <div className="group relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border/80 bg-muted shadow-sm">
              {isVideo ? (
                <video
                  className="h-full w-full object-cover"
                  src={article.heroMediaUrl}
                  poster={article.heroVideoThumbnail || article.coverImage}
                  controls
                  playsInline
                />
              ) : image ? (
                <>
                  <Image
                    src={image}
                    alt={
                      article.heroMediaAlt ||
                      article.heroTitle ||
                      article.title
                    }
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-102"
                  />
                  {/* Subtle bottom gradient for image caption legibility */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 sm:p-5 text-white" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white/90">
                    <span className="line-clamp-1 flex items-center gap-1.5 text-[11px] font-medium drop-shadow-sm">
                      <Camera className="size-3 text-accent shrink-0" />
                      {article.heroMediaAlt || article.title}
                    </span>
                    <span className="shrink-0 text-[10px] uppercase tracking-wider text-white/70">
                      Joric Builders Archive
                    </span>
                  </div>
                </>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-primary/15 via-muted to-accent/10 p-8 text-center">
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-primary text-white shadow-sm mb-3">
                    <HardHat className="size-7 text-accent" />
                  </div>
                  <h3 className="text-base font-black text-primary">
                    {article.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Joric Builders Editorial Architecture &amp; Construction Series
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Aside Column: Social Share Aside (Replacing Ad) */}
          <div className="lg:col-span-4 xl:col-span-4 flex flex-col">
            <div className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-2xl border border-border/80 bg-card p-5 sm:p-6 shadow-xs">
              <div>
                <div className="mb-3.5 flex items-center justify-between border-b border-border/70 pb-3">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-primary">
                     <span>Share This Story</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    Official Channels
                  </span>
                </div>

                <p className="mb-3.5 text-xs leading-relaxed text-muted-foreground">
                  Found this article informative? Broadcast these construction insights with your network.
                </p>

                <SocialShare title={article.title} url={url} layout="vertical" showLabel={false} />
              </div>

              <div className="mt-4 border-t border-border/70 pt-3 flex items-center justify-between text-[11px] text-muted-foreground">
                <span className="font-semibold text-primary">Joric Builders Journal</span>
                <span className="text-accent font-bold">2026 Edition</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
