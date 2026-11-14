
"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowUp, List, Clock3 } from "lucide-react";

export interface TocHeading {
  id: string;
  text: string;
  level: number;
}

interface ArticleTocProps {
  headings?: TocHeading[];
  readingTime?: number;
}

export function ArticleToc({
  headings = [],
  readingTime,
}: ArticleTocProps) {
  const [activeId, setActiveId] = useState("");
  const [readingProgress, setReadingProgress] = useState(0);
  const [detectedHeadings, setDetectedHeadings] =
    useState<TocHeading[]>(headings);

  // Discover article headings and available content sections.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const articleContainer = document.getElementById(
        "article-main-content",
      );

      if (!articleContainer) {
        setDetectedHeadings(headings);
        return;
      }

      const headingNodes = articleContainer.querySelectorAll("h2, h3");
      const items: TocHeading[] = [];

      headingNodes.forEach((node, index) => {
        let id = node.id;

        if (!id) {
          id = `heading-section-${index + 1}`;
          node.id = id;
        }

        items.push({
          id,
          text: node.textContent?.trim() || `Section ${index + 1}`,
          level: node.tagName.toLowerCase() === "h2" ? 2 : 3,
        });
      });

      const landmarks: TocHeading[] = [
        {
          id: "gallery-section",
          text: "Media & Gallery",
          level: 2,
        },
        {
          id: "resources-section",
          text: "Resources & Links",
          level: 2,
        },
        {
          id: "comments-section",
          text: "Discussion & Feedback",
          level: 2,
        },
      ];

      landmarks.forEach((landmark) => {
        if (document.getElementById(landmark.id)) {
          items.push(landmark);
        }
      });

      setDetectedHeadings(items.length > 0 ? items : headings);
    });

    return () => cancelAnimationFrame(frame);
  }, [headings]);

  // Reading progress and active section tracking.
  useEffect(() => {
    const handleScroll = () => {
      const articleEl = document.getElementById(
        "article-main-content",
      );

      if (articleEl) {
        const rect = articleEl.getBoundingClientRect();
        const totalHeight = rect.height;
        const scrollableHeight = Math.max(
          1,
          totalHeight - window.innerHeight * 0.5,
        );

        const currentScrolled = Math.max(0, -rect.top);

        const progress = Math.max(
          0,
          Math.min(100, (currentScrolled / scrollableHeight) * 100),
        );

        setReadingProgress(Math.round(progress));
      }

      const elements = detectedHeadings
        .map((heading) => ({
          id: heading.id,
          element: document.getElementById(heading.id),
        }))
        .filter(
          (
            item,
          ): item is {
            id: string;
            element: HTMLElement;
          } => item.element instanceof HTMLElement,
        );

      let currentActive = "";

      for (const { id, element } of elements) {
        if (element.getBoundingClientRect().top <= 140) {
          currentActive = id;
        } else {
          break;
        }
      }

      if (currentActive) {
        setActiveId(currentActive);
      } else if (elements.length > 0 && window.scrollY < 200) {
        setActiveId(elements[0].id);
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    const frame = requestAnimationFrame(handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(frame);
    };
  }, [detectedHeadings]);

  const scrollTo = useCallback((id: string) => {
    const element = document.getElementById(id);

    if (!element) return;

    const top =
      element.getBoundingClientRect().top + window.scrollY - 100;

    window.scrollTo({
      top,
      behavior: "smooth",
    });

    setActiveId(id);
  }, []);

  const backToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  if (detectedHeadings.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label="Table of contents"
      className="overflow-hidden rounded-xl border border-border bg-card shadow-sm"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-5 py-4 bg-primary">
        <div className="flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-lg bg-accent text-white">
            <List className="size-[18px]" />
          </div>

          <div>
            <h2 className="text-base font-extrabold tracking-normal text-white">
              In This Article
            </h2>
            <p className="mt-0.5 text-[11px] font-medium text-muted">
              Table of contents
            </p>
          </div>
        </div>

        {readingTime ? (
          <div className="flex items-center gap-1.5 rounded-md bg-muted px-2.5 py-1.5 text-xs font-semibold text-muted-foreground">
            <Clock3 className="size-3.5 text-accent" />
            <span>{readingTime} min read</span>
          </div>
        ) : null}
      </div>

      {/* Reading Progress */}
      <div className="border-b border-border px-5 py-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm font-semibold text-muted-foreground">
            Reading progress
          </span>

          <span className="text-xs font-bold tabular-nums text-accent">
            {readingProgress}%
          </span>
        </div>

        <div
          className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-label="Article reading progress"
          aria-valuenow={readingProgress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full bg-accent transition-[width] duration-200"
            style={{ width: `${readingProgress}%` }}
          />
        </div>
      </div>

      {/* Contents */}
      <div className="px-3 py-4 sm:px-4">
        <p className="mb-3 px-2 text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
          On this page
        </p>

        <ul className="space-y-1">
          {detectedHeadings.map((heading) => {
            const isActive = activeId === heading.id;

            return (
              <li
                key={heading.id}
                className={heading.level === 3 ? "pl-4" : ""}
              >
                <button
                  type="button"
                  onClick={() => scrollTo(heading.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] leading-relaxed transition-colors duration-200 ${
                    isActive
                      ? "bg-primary/5 font-bold text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-primary"
                  }`}
                >
                  {/* Active indicator */}
                  <span
                    className={`mt-1.5 h-4 w-[3px] shrink-0 rounded-full ${
                      isActive ? "bg-accent" : "bg-transparent"
                    }`}
                  />

                  <span className="line-clamp-2 flex-1">
                    {heading.text}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Footer */}
      <div className="border-t border-border bg-muted/30 px-5 py-3">
        <button
          type="button"
          onClick={backToTop}
          className="group inline-flex items-center gap-2 text-xs font-bold text-primary transition-colors hover:text-accent"
        >
          <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" />
          Back to top
        </button>
      </div>
    </nav>
  );
}
