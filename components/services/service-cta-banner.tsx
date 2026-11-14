
"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  CheckSquare2,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ServiceData } from "./service-types";

interface ServiceCtaBannerProps {
  service: ServiceData;
}

export function ServiceCtaBanner({ service }: ServiceCtaBannerProps) {
  const ctaText =
    service.ctaText || "Request a Free Site Assessment & Quotation";

  const ctaUrl =
    service.ctaUrl ||
    `/contact?service=${encodeURIComponent(service.slug)}`;

  const whatsappUrl =
    "https://wa.me/254722000000?text=" +
    encodeURIComponent(
      `Hello Joric Builders, I am inquiring about your ${service.title} services.`
    );

  const trustItems = [
    "NCA Accredited Building Contractor",
    "KEBS Certified Precast & Materials",
    "Transparent, Milestone-Based Billing",
  ];

  return (
    <section className="relative isolate overflow-hidden border-t border-border/60 bg-muted/20 py-16 sm:py-20">
      {/* Background accents */}
      <div className="pointer-events-none absolute -right-40 -top-40 size-[30rem] rounded-full bg-primary/[0.07] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 size-[30rem] rounded-full bg-accent/[0.08] blur-3xl" />

      {/* Subtle decorative grid */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="container relative mx-auto px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl border border-primary/15 bg-card shadow-xl shadow-primary/[0.04]">
          {/* Top accent line */}
          <div className="h-1 w-full bg-gradient-to-r from-primary via-accent to-primary" />

          <div className="relative px-6 py-12 text-center sm:px-10 sm:py-16 lg:px-16 lg:py-20">
            {/* Decorative elements */}
            <div className="pointer-events-none absolute -right-16 top-0 size-56 rounded-full bg-primary/[0.04] blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 left-0 size-56 rounded-full bg-accent/[0.06] blur-3xl" />

            {/* Eyebrow */}
            <div className="relative mb-6 flex justify-center">
              <span className="inline-flex items-center gap-2 rounded-md border border-primary/20 bg-primary/5 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-primary sm:text-xs">
                   Build With Confidence
              </span>
            </div>

            {/* Heading */}
            <h2 className="relative mx-auto max-w-5xl text-3xl font-bold leading-tight tracking-tight text-primary sm:text-4xl md:text-5xl lg:text-[3.5rem]">
              Ready to Start Your{" "}
              <span className="text-accent">{service.title}</span>{" "}
              Project?
            </h2>

            {/* Description */}
            <p className="relative mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              From soil testing and architectural modelling to precast
              manufacturing and turnkey handover, Joric Builders delivers
              exceptional engineering standards and dependable construction
              solutions across Kenya.
            </p>

            {/* CTA Actions */}
            <div className="relative mt-9 flex flex-col items-stretch justify-center gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 ">
              <Link
                href={ctaUrl}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "group h-12 gap-3 rounded-lg bg-primary px-6 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/20 sm:px-8 sm:text-base"
                )}
              >
                {ctaText}
                <ArrowRight className="size-4 text-accent transition-transform group-hover:translate-x-1" />
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "group h-12 gap-2 text-accent rounded-md border-accent bg-background px-6 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-accent/90 sm:text-base"
                )}
              >
                <MessageCircle className="size-4 text-accent transition-colors hover:bg-primary" />
                Chat on WhatsApp
                <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:text-white" />
              </a>
            </div>

            {/* Direct Contact */}
            <div className="relative mt-6 flex flex-wrap items-center justify-center gap-2 text-based text-muted-foreground">
              <PhoneCall className="size-4 text-accent" />
              <span>Prefer speaking directly?</span>
              <a
                href="tel:+254745114480"
                className="font-bold text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
              >
                +254 745 114 480
              </a>
            </div>

            {/* Trust indicators */}
            <div className="relative mt-10 border-t border-border/70 pt-8 sm:mt-12">
              <div className="mb-5 flex items-center justify-center gap-2">
                <ShieldCheck className="size-4 text-primary" />
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground sm:text-xs">
                  Quality & Reliability You Can Trust
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 sm:gap-x-8">
                {trustItems.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-left text-xs font-medium text-muted-foreground sm:text-sm"
                  >
                    <CheckSquare2 className="size-4 shrink-0 text-accent" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
