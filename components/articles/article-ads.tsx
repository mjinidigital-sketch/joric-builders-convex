import Link from "next/link";
import {
  ArrowRight,
  Award,
  Calculator,
  CheckCircle2,
  Download,
  ExternalLink,
  FileSpreadsheet,
  HardHat,
  PhoneCall,
  Sparkles,
} from "lucide-react";

/**
 * LeftSidebarAd
 * Modern skyscraper newspaper sponsor slot for the left rail.
 */
export function LeftSidebarAd() {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-accent/25 bg-gradient-to-b from-card via-card to-accent/5 p-4 shadow-xs transition-all duration-300 hover:border-accent hover:shadow-sm">
      {/* Newspaper Ad Tag */}
      <div className="mb-2.5 flex items-center justify-between text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground/80">
        <span className="flex items-center gap-1">
          <Sparkles className="size-2.5 text-accent" />
          Partner Spotlight
        </span>
        <span className="rounded-xs bg-muted px-1.5 py-0.5">Ad</span>
      </div>

      <div className="mb-2 flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Calculator className="size-4 text-accent" />
      </div>

      <h3 className="text-xs font-black leading-snug text-primary">
        Free Building Cost Estimate &amp; BOQ Review
      </h3>

      <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
        Building in Kenya? Get a verified bill of quantities, architectural design audit, and transparent budget before breaking ground.
      </p>

      <ul className="my-2.5 space-y-1 text-[10px] text-foreground/80">
        <li className="flex items-center gap-1.5">
          <CheckCircle2 className="size-3 text-accent shrink-0" />
          <span>NCA Grade 1 Certified Standards</span>
        </li>
        <li className="flex items-center gap-1.5">
          <CheckCircle2 className="size-3 text-accent shrink-0" />
          <span>Realistic Material Price Audits</span>
        </li>
      </ul>

      <Link
        href="/contact"
        className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg bg-accent px-3 py-2 text-center text-xs font-bold text-accent-foreground shadow-xs transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
      >
        <span>Request Cost Audit</span>
        <ArrowRight className="size-3.5" />
      </Link>

      <p className="mt-2 text-center text-[9px] text-muted-foreground/70">
        Verified contractor services · Nairobi, Kiambu &amp; Countrywide
      </p>
    </div>
  );
}

/**
 * RightSidebarAd
 * High-conversion commercial sponsor banner for the right rail.
 */
export function RightSidebarAd() {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-primary/20 bg-gradient-to-br from-primary/5 via-card to-accent/5 p-4 sm:p-5 shadow-xs transition-all duration-300 hover:border-primary/40 hover:shadow-sm">
      {/* Newspaper Ad Tag */}
      <div className="mb-3 flex items-center justify-between text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground/80">
        <span className="flex items-center gap-1 text-primary">
          <Award className="size-3 text-accent" />
          Commercial Feature
        </span>
        <span className="rounded-xs border border-border px-1.5 py-0.5 text-muted-foreground">
          Sponsored
        </span>
      </div>

      <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-primary">
        <HardHat className="size-3 text-accent" />
        Grade 1 Contractors
      </div>

      <h3 className="text-sm font-black leading-snug text-primary">
        Build with Joric Builders: Turnkey Construction
      </h3>

      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
        From architectural drafting, soil testing, and county approvals to structural construction and luxury interior finishes.
      </p>

      <div className="my-3 rounded-lg border border-border/80 bg-background/60 p-2.5">
        <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
          <span>Consultation Slot</span>
          <span className="text-emerald-600 font-bold">Available This Week</span>
        </div>
      </div>

      <Link
        href="/contact"
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-3.5 py-2.5 text-xs font-bold text-primary-foreground shadow-xs transition-all duration-200 hover:bg-primary/90"
      >
        <span>Book Project Review</span>
        <ArrowRight className="size-3.5 text-accent" />
      </Link>
    </div>
  );
}

/**
 * BuildingGuideAd
 * Lead generation guide ad for right sidebar or bottom.
 */
export function BuildingGuideAd() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-border/80 bg-card p-4 shadow-xs">
      <div className="mb-2 text-[9px] font-black uppercase tracking-[0.18em] text-accent">
        Free Resource Download
      </div>

      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
          <FileSpreadsheet className="size-5" />
        </div>
        <div>
          <h4 className="text-xs font-bold text-foreground">
            2026 Kenya Building Rates &amp; Material Index
          </h4>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            Comprehensive breakdown of cement, steel, masonry, and labor unit rates.
          </p>
        </div>
      </div>

      <Link
        href="/contact?ref=guide"
        className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-primary/20 bg-primary/5 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
      >
        <Download className="size-3 text-accent" />
        <span>Get Free PDF Guide</span>
      </Link>
    </div>
  );
}

/**
 * InArticleEditorialAd
 * Mid-article newspaper editorial sponsor ribbon.
 */
export function InArticleEditorialAd() {
  return (
    <aside
      aria-label="Sponsored editorial"
      className="my-8 overflow-hidden rounded-xl border-y-2 border-primary/20 bg-gradient-to-r from-primary/5 via-card to-accent/5 p-4 sm:p-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5 max-w-xl">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-accent animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">
              Special Editorial Spotlight
            </span>
            <span className="text-[10px] text-muted-foreground">· Advertisement</span>
          </div>

          <h3 className="text-base font-black tracking-tight text-primary sm:text-lg">
            Ready to break ground on your commercial or residential plot?
          </h3>

          <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Speak directly with Joric Builders registered structural engineers and project managers. We provide end-to-end design, approvals, and construction execution.
          </p>
        </div>

        <div className="shrink-0 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-primary/90"
          >
            <span>Request Site Visit</span>
            <ArrowRight className="size-3.5 text-accent" />
          </Link>
          <a
            href="tel:+254700000000"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2.5 text-xs font-medium text-foreground hover:bg-muted"
          >
            <PhoneCall className="size-3.5 text-accent" />
            <span className="hidden md:inline">Call Us</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
