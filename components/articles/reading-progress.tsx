"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Clock3, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ReadingProgressProps {
  title?: string;
  categoryName?: string;
  readingTime?: number;
}

export function ReadingProgress({
  title,
  categoryName,
  readingTime,
}: ReadingProgressProps) {
  const [progress, setProgress] = useState(0);
  const [showStickyHeader, setShowStickyHeader] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = window.scrollY;
      const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      if (height > 0) {
        const scrolled = Math.min(100, Math.max(0, (winScroll / height) * 100));
        setProgress(scrolled);
      }

      // Show sticky header after scrolling past 350px
      if (winScroll > 350) {
        setShowStickyHeader(true);
      } else {
        setShowStickyHeader(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Topmost Reading Progress Line */}
      <div
        className="fixed top-0 left-0 right-0 z-50 h-1 bg-muted/30"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-primary via-primary to-accent transition-all duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Modern Compact Reading Bar (Appears when scrolled) */}
      <div
        className={`fixed top-1 left-0 right-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur-md transition-all duration-300 ${
          showStickyHeader
            ? "translate-y-0 opacity-100 shadow-xs"
            : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <div className="container mx-auto flex h-12 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/articles"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="size-3.5" />
              <span className="hidden sm:inline">Articles</span>
            </Link>

            <span className="hidden text-muted-foreground/40 sm:inline">/</span>

            {categoryName && (
              <span className="hidden rounded-sm bg-accent/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent md:inline-block">
                {categoryName}
              </span>
            )}

            <p className="line-clamp-1 text-xs font-bold text-foreground sm:text-sm">
              {title}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3 text-xs text-muted-foreground">
            {readingTime ? (
              <span className="hidden items-center gap-1 sm:flex font-medium">
                <Clock3 className="size-3.5 text-accent" />
                {readingTime} min read
              </span>
            ) : null}

            <span className="font-mono text-[11px] font-bold text-primary">
              {Math.round(progress)}%
            </span>

            <Button
              variant="outline"
              size="sm"
              className="h-8 gap-1.5 text-xs border-primary/20 hover:border-primary hover:text-primary"
              onClick={() => {
                if (typeof navigator !== "undefined" && navigator.share) {
                  navigator.share({
                    title: title || "Joric Builders Article",
                    url: window.location.href,
                  }).catch(() => {});
                } else {
                  navigator.clipboard.writeText(window.location.href);
                }
              }}
            >
              <Share2 className="size-3 text-accent" />
              <span className="hidden sm:inline">Share</span>
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
