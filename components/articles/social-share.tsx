"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Link2, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.89h-2.33v6.99A10 10 0 0 0 22 12Z" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.978-.276-.101-.476-.15-.677.15-.2.301-.777.978-.952 1.179-.175.201-.351.226-.652.075s-1.272-.469-2.424-1.496c-.896-.799-1.501-1.786-1.677-2.087-.175-.301-.019-.464.132-.614.135-.135.301-.351.451-.527.151-.175.201-.301.301-.501.101-.201.05-.376-.025-.527-.075-.15-.677-1.631-.928-2.233-.244-.585-.492-.506-.677-.515-.175-.009-.376-.009-.577-.009s-.527.075-.802.376c-.276.301-1.054 1.029-1.054 2.508 0 1.479 1.079 2.908 1.229 3.109.15.201 2.124 3.243 5.145 4.549.719.311 1.28.497 1.718.636.722.23 1.379.197 1.9.119.58-.088 1.78-.727 2.031-1.43.251-.702.251-1.304.175-1.43-.075-.125-.276-.201-.577-.351zM12.004 21.75c-1.75 0-3.415-.463-4.887-1.275l-.351-.194-3.633.953.97-3.543-.23-.365A9.704 9.704 0 0 1 2.25 12c0-5.376 4.374-9.75 9.754-9.75 5.379 0 9.75 4.374 9.75 9.75 0 5.376-4.371 9.75-9.75 9.75zm0-17.5c-4.273 0-7.75 3.477-7.75 7.75 0 1.492.425 2.898 1.18 4.098l.278.438-.61 2.228 2.28-.598.424.252a7.705 7.705 0 0 0 4.198 1.232c4.273 0 7.75-3.477 7.75-7.75 0-4.273-3.477-7.75-7.75-7.75z" />
    </svg>
  );
}

interface SocialShareProps {
  title: string;
  url: string;
  layout?: "horizontal" | "vertical" | "compact";
  showLabel?: boolean;
}

export function SocialShare({
  title,
  url,
  layout = "horizontal",
  showLabel = true,
}: SocialShareProps) {
  const [copied, setCopied] = useState(false);

  const absoluteUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${url}`
      : `https://joricbuilders.co.ke${url}`;
  const encodedUrl = encodeURIComponent(absoluteUrl);
  const encodedTitle = encodeURIComponent(title);

  const networks = [
    {
      label: "WhatsApp",
      actionText: "Share via WhatsApp",
      href: `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`,
      icon: WhatsAppIcon,
      bgClass: "bg-[#25D366] hover:bg-[#20ba59] text-white border-[#25D366] shadow-[#25D366]/20",
    },
    {
      label: "X (Twitter)",
      actionText: "Post to X",
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      icon: XIcon,
      bgClass: "bg-black hover:bg-neutral-900 text-white border-black shadow-black/20",
    },
    {
      label: "LinkedIn",
      actionText: "Share with Network",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      icon: LinkedInIcon,
      bgClass: "bg-[#0A66C2] hover:bg-[#084e96] text-white border-[#0A66C2] shadow-[#0A66C2]/20",
    },
    {
      label: "Facebook",
      actionText: "Share on Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      icon: FacebookIcon,
      bgClass: "bg-[#1877F2] hover:bg-[#1464c9] text-white border-[#1877F2] shadow-[#1877F2]/20",
    },
  ];

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(absoluteUrl);
      setCopied(true);
      toast.success("Link copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy link");
    }
  };

  const shareNative = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url: absoluteUrl });
      } catch {
        // user cancelled
      }
    } else {
      copyLink();
    }
  };

  if (layout === "vertical") {
    return (
      <div className="flex flex-col gap-2.5">
        {showLabel && (
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-1">
            <Share2 className="size-3 text-accent" />
            <span>Share This Story</span>
          </div>
        )}

        <div className="flex flex-col gap-2">
          {networks.map(({ label, actionText, href, icon: Icon, bgClass }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Share on ${label}`}
              className={`group flex items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-xs font-bold shadow-xs transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] ${bgClass}`}
              title={`Share on ${label}`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Icon className="size-4 shrink-0 transition-transform group-hover:scale-110" />
                <span className="truncate">{actionText}</span>
              </div>
              <ArrowUpRight className="size-3.5 shrink-0 opacity-80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
            </a>
          ))}

          <button
            type="button"
            onClick={copyLink}
            aria-label="Copy article link"
            title="Copy article link"
            className={`group flex items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-xs font-bold shadow-xs transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] ${
              copied
                ? "bg-emerald-600 text-white border-emerald-600 shadow-emerald-600/20"
                : "bg-primary text-white border-primary shadow-primary/20 hover:bg-primary/90"
            }`}
          >
            <div className="flex items-center gap-2.5">
              {copied ? (
                <Check className="size-4 shrink-0 text-white" />
              ) : (
                <Copy className="size-4 shrink-0 transition-transform group-hover:scale-110" />
              )}
              <span>{copied ? "Link Copied!" : "Copy Story Link"}</span>
            </div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider opacity-85">
              {copied ? "Copied" : "URL"}
            </span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {showLabel && (
        <span className="text-xs font-medium text-muted-foreground">Share:</span>
      )}
      {networks.map(({ label, href, icon: Icon, bgClass }) => (
        <Button
          key={label}
          size="sm"
          className={`gap-1.5 font-bold shadow-2xs transition-transform hover:scale-105 ${bgClass}`}
          render={
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Share on ${label}`}
            />
          }
          nativeButton={false}
        >
          <Icon className="size-3.5" />
          <span className="hidden sm:inline">{label}</span>
        </Button>
      ))}

      <Button
        size="sm"
        className={`gap-1.5 font-bold shadow-2xs transition-transform hover:scale-105 ${
          copied
            ? "bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700"
            : "bg-primary text-white border-primary hover:bg-primary/90"
        }`}
        onClick={copyLink}
      >
        {copied ? (
          <>
            <Check className="size-3.5 text-white" />
            <span className="hidden sm:inline">Copied!</span>
          </>
        ) : (
          <>
            <Link2 className="size-3.5" />
            <span className="hidden sm:inline">Copy Link</span>
          </>
        )}
      </Button>

      {typeof navigator !== "undefined" && (
        <Button
          variant="ghost"
          size="sm"
          className="sm:hidden gap-1.5 text-muted-foreground hover:text-primary"
          onClick={shareNative}
          aria-label="More sharing options"
        >
          <Share2 className="size-3.5" />
        </Button>
      )}
    </div>
  );
}
