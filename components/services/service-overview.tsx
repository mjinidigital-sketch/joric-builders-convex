
"use client";

import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Calculator,
  Check,
  Clock3,
  Download,
  FileText,
  Phone,
  ShieldCheck,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { RichText } from "@/components/ui/rich-text";
import { ServiceData } from "./service-types";

interface ServiceOverviewProps {
  service: ServiceData;
}

const steps = [
  {
    num: "01",
    title: "Consultation & Site Assessment",
    desc: "Our engineers evaluate your site conditions, structural specifications, and architectural goals.",
  },
  {
    num: "02",
    title: "Design, BOQ & Quotation",
    desc: "We provide an itemized Bill of Quantities (BOQ), material specifications, and transparent cost estimates.",
  },
  {
    num: "03",
    title: "Manufacturing & Installation",
    desc: "Work is carried out by experienced foremen and technicians, following applicable NCA and KEBS guidelines.",
  },
  {
    num: "04",
    title: "Quality Sign-Off & Handover",
    desc: "The project undergoes a final quality review, applicable testing, and a structured handover.",
  },
];

const pricingBenefits = [
  "Free preliminary site consultation",
  "Itemized Bill of Quantities (BOQ)",
  "Transparent material and labour breakdown",
  "Fixed-price contracts available",
];

export function ServiceOverview({ service }: ServiceOverviewProps) {
  return (
    <section className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">

          {/* LEFT: Main Content */}
          <main className="min-w-0 lg:col-span-8">

            {/* Service Overview */}
            <section>
              <div className="mb-8 flex items-center gap-3">
                <span className="h-8 w-1 bg-primary" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                  Service Overview
                </span>
              </div>

            <h2 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">
  <span className="text-primary">
    Overview
  </span>{" "}
  <span className="text-accent">
    & Scope of Work
  </span>
</h2>

              <p className="mt-4 max-w-3xl text-base leading-8 text-muted-foreground">
                {service.summary}
              </p>

              <div className="service-overview-content mt-6 min-w-0">
               <RichText
  content={service.description}
  className={cn(
    "prose prose-lg mt-6 max-w-none",
    "prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-accent",
    "prose-h2:mt-10 prose-h2:mb-4 prose-h2:text-2xl",
    "prose-h3:mt-8 prose-h3:mb-3 prose-h3:text-xl prose-h3:text-accent",
    "prose-p:leading-8 prose-p:text-muted-foreground",
    "prose-strong:font-semibold prose-strong:text-foreground",
    "prose-a:font-medium prose-a:text-primary prose-a:underline prose-a:decoration-primary/30 prose-a:underline-offset-4",
    "prose-a:transition-colors prose-a:hover:text-accent prose-a:hover:decoration-accent",
    "prose-li:my-2 prose-li:marker:text-accent",
    "prose-blockquote:border-l-accent prose-blockquote:text-muted-foreground",
    "prose-hr:border-border",
  )}
/>
              </div>
            </section>

            {/* Process */}
            <section className="mt-20 border-t border-border pt-12 sm:mt-24 sm:pt-16">

              <div className="mb-12">
                <div className="mb-5 flex items-center gap-3">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                    How We Work
                  </span>
                  <span className="h-px w-12 bg-primary/40" />
                </div>

               <h3 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
  <span className="text-primary">From Planning to</span>{" "}
  <span className="text-accent">Completion.</span>
</h3>

                <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
                  Every project follows a carefully structured process
                  designed to deliver quality, accountability and
                  professional results.
                </p>
              </div>

              {/* Timeline */}
              <div className="relative">
                <div className="absolute bottom-8 left-[19px] top-8 hidden w-px bg-border sm:block" />

                <div className="space-y-0">
                  {steps.map((step, index) => (
                    <div
                      key={step.num}
                      className="group relative grid grid-cols-[40px_minmax(0,1fr)] gap-5 border-b border-border/70 py-7 first:pt-0 last:border-b-0 sm:grid-cols-[40px_minmax(0,1fr)] sm:gap-7"
                    >
                      <div className="relative z-10 flex size-10 items-center justify-center border border-border bg-background text-xs font-bold text-muted-foreground transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                        {step.num}
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-3">
                          <h4 className="text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-accent sm:text-xl">
                            {step.title}
                          </h4>

                          {index === 0 && (
                            <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                              Start
                            </span>
                          )}
                        </div>

                        <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Technical Resources */}
            {service.usefulLinks && service.usefulLinks.length > 0 && (
              <section className="mt-20 border-t border-border pt-12 sm:mt-24 sm:pt-16">

                <div className="mb-8">
                 <div className="mb-5 flex items-center gap-3">
  <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
    Further Reading
  </span>
  <span className="h-px w-12 bg-accent/50" />
</div>

<h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
  <span className="text-primary">Technical</span>{" "}
  <span className="text-accent">Resources</span>
</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    Useful documents, technical information and additional
                    resources related to this service.
                  </p>
                </div>

           <div className="divide-y divide-border border-y border-border">
  {service.usefulLinks.map((link, index) => (
    <a
      key={link.url || index}
      href={link.url}
      target={link.isExternal ? "_blank" : undefined}
      rel={link.isExternal ? "noopener noreferrer" : undefined}
      className="group flex min-w-0 items-center justify-between gap-4 py-5 transition-colors hover:bg-muted/30"
    >
      <div className="flex min-w-0 items-center gap-4">
        <span className="text-xs font-bold tabular-nums text-accent">
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="min-w-0">
          <h4 className="truncate text-sm font-bold text-primary transition-colors group-hover:text-accent">
            {link.label}
          </h4>

          {link.description && (
            <p className="mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground">
              {link.description}
            </p>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 text-accent transition-transform group-hover:translate-x-1">
        <Download className="size-4" />
        <ArrowUpRight className="size-4" />
      </div>
    </a>
  ))}
</div>
              </section>
            )}

          </main>

          {/* RIGHT: Sticky Sidebar */}
        <aside
  className={cn(
    "min-w-0 space-y-5",
    "lg:sticky lg:top-6 lg:col-span-4 lg:self-start",
    "lg:max-h-[calc(100svh-3rem)] lg:overflow-y-auto",
    "lg:overscroll-contain lg:pr-1",
    "lg:[scrollbar-width:thin]",
  )}
>
  {/* Pricing Panel */}
  <div className="border border-border bg-card">
    <div className="flex items-center justify-between border-b border-border px-5 py-4 sm:px-6">
      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
        Investment & Pricing
      </span>

      <Calculator className="size-4 text-accent" />
    </div>

    <div className="p-5 sm:p-7">
      <p className="text-sm font-medium text-muted-foreground">
        Project Quotation
      </p>

      <div className="mt-5">
        {service.startingPrice ? (
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="text-sm font-bold text-accent">
              {service.currency || "KES"}
            </span>

            <span className="text-4xl font-black tracking-tight text-primary sm:text-5xl">
              {service.startingPrice.toLocaleString()}
            </span>
          </div>
        ) : (
          <h3 className="text-3xl font-black tracking-tight">
            <span className="text-primary">Custom</span>{" "}
            <span className="text-accent">Quote</span>
          </h3>
        )}
      </div>

      {service.pricingNote && (
        <p className="mt-4 text-xs leading-6 text-muted-foreground">
          {service.pricingNote}
        </p>
      )}

      <div className="my-7 h-px bg-border" />

      <p className="mb-5 text-xs font-bold uppercase tracking-wider text-primary">
        Whats Included
      </p>

      <div className="space-y-4">
        {pricingBenefits.map((benefit) => (
          <div key={benefit} className="flex items-start gap-3">
            <div className="mt-0.5 flex size-4 shrink-0 items-center justify-center bg-accent/10 text-accent">
              <Check className="size-3" />
            </div>

            <span className="text-sm leading-5 text-muted-foreground">
              {benefit}
            </span>
          </div>
        ))}
      </div>

      <Link
        href={`/contact?service=${encodeURIComponent(service.slug)}`}
        className={cn(
          buttonVariants({ size: "lg" }),
          "mt-8 flex w-full items-center justify-center gap-2 rounded-none font-bold",
        )}
      >
        Request a Quotation
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </Link>

      <p className="mt-4 text-center text-[11px] text-muted-foreground">
        No obligation. Lets discuss your project.
      </p>
    </div>
  </div>

  {/* Contact Panel */}
  <div className="border border-border bg-muted/30 p-5 sm:p-6">
    <div className="flex items-center gap-3">
      <div className="flex size-10 items-center justify-center bg-primary text-primary-foreground">
        <Phone className="size-4" />
      </div>

      <div>
        <p className="text-[10px] font-bold uppercase tracking-wider text-accent">
          Need assistance?
        </p>

        <h3 className="text-base font-bold text-primary">
          Talk to Our Team
        </h3>
      </div>
    </div>

    <p className="mt-5 text-sm leading-7 text-muted-foreground">
      Have questions about specifications, pricing or project timelines? Our
      team is ready to assist.
    </p>

    <a
      href="tel:+254722000000"
      className="group mt-5 flex items-center justify-between border border-border bg-background px-4 py-3 transition-colors hover:border-accent"
    >
      <span className="text-sm font-bold text-primary transition-colors group-hover:text-accent">
        +254 722 000 000
      </span>

      <ArrowUpRight className="size-4 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>

    <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
      <Clock3 className="size-3.5 text-accent" />
      Mon – Sat: 8:00 AM – 6:00 PM EAT
    </div>
  </div>

  {/* Compliance */}
  <div className="border border-border p-5">
    <div className="flex items-center gap-3">
      <ShieldCheck className="size-5 text-accent" />

      <h3 className="text-sm font-bold text-primary">
        Quality & <span className="text-accent">Compliance</span>
      </h3>
    </div>

    <p className="mt-3 text-xs leading-6 text-muted-foreground">
      Projects are undertaken with consideration for applicable National
      Construction Authority (NCA) regulations, Kenya Bureau of Standards
      (KEBS), and relevant county building requirements.
    </p>
  </div>
</aside>
        </div>
      </div>
    </section>
  );
}
