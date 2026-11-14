"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface RichTextProps extends React.HTMLAttributes<HTMLDivElement> {
  content?: string;
  className?: string;
}

/**
 * RichText Component
 * Renders HTML content (WYSIWYG/CMS output) with balanced, proportional title sizes,
 * clean readable paragraph spacing, and styled lists and blockquotes.
 */
export function RichText({ content, className, ...props }: RichTextProps) {
  if (!content) return null;

  return (
    <div
      className={cn(
        "rich-text prose max-w-none text-foreground/90 leading-relaxed",
        // Scoped overrides ensuring titles are never rendered too big
        "[&_h1]:!text-2xl sm:[&_h1]:!text-3xl [&_h1]:!font-extrabold [&_h1]:!tracking-tight [&_h1]:!text-foreground [&_h1]:!mt-8 [&_h1]:!mb-4 [&_h1]:!pb-2 [&_h1]:!border-b [&_h1]:!border-border/60",
        "[&_h2]:!text-lg sm:[&_h2]:!text-xl [&_h2]:!font-bold [&_h2]:!tracking-tight [&_h2]:!text-foreground [&_h2]:!mt-7 [&_h2]:!mb-3.5",
        "[&_h3]:!text-base sm:[&_h3]:!text-lg [&_h3]:!font-semibold [&_h3]:!tracking-tight [&_h3]:!text-foreground [&_h3]:!mt-5 [&_h3]:!mb-2.5",
        "[&_h4]:!text-sm sm:[&_h4]:!text-base [&_h4]:!font-semibold [&_h4]:!text-foreground [&_h4]:!mt-4 [&_h4]:!mb-2",
        "[&_p]:!text-[15px] sm:[&_p]:!text-base [&_p]:!leading-relaxed [&_p]:!text-muted-foreground [&_p]:!my-3.5",
        "[&_ul]:!my-3.5 [&_ul]:!list-disc [&_ul]:!pl-5 [&_ul]:!space-y-1.5",
        "[&_ol]:!my-3.5 [&_ol]:!list-decimal [&_ol]:!pl-5 [&_ol]:!space-y-1.5",
        "[&_li]:!text-[15px] sm:[&_li]:!text-base [&_li]:!leading-relaxed [&_li]:!text-muted-foreground",
        "[&_strong]:!font-semibold [&_strong]:!text-foreground",
        "[&_b]:!font-semibold [&_b]:!text-foreground",
        "[&_a]:!text-primary [&_a]:!font-medium [&_a]:!underline [&_a]:!underline-offset-3 hover:[&_a]:!text-primary/80",
        "[&_blockquote]:!border-l-4 [&_blockquote]:!border-primary/80 [&_blockquote]:!bg-muted/30 [&_blockquote]:!pl-4 [&_blockquote]:!py-2 [&_blockquote]:!my-4 [&_blockquote]:!rounded-r-lg [&_blockquote]:!italic",
        className
      )}
      dangerouslySetInnerHTML={{ __html: content }}
      {...props}
    />
  );
}

export default RichText;

