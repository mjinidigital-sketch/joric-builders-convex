
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  HardHat,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { ServiceData } from "./service-types";

interface ServiceHeroProps {
  service: ServiceData;
}

export function ServiceHero({ service }: ServiceHeroProps) {
  const categoryName = service.category?.name || service.categoryName;

  const heroTitle = service.heroTitle || service.title;

  const heroSubtitle =
    service.heroSubtitle ||
    "Professional Construction & Engineering Services";

  const heroDescription = service.heroDescription || service.summary;

  const mediaUrl =
    service.heroMediaUrl ||
    service.coverImage ||
    "/images/services/bio-digesta/bio-digester-1.webp";

  const mediaAlt =
    service.heroMediaAlt || service.coverImageAlt || service.title;

  const primaryCtaText =
    service.heroCta || service.ctaText || "Request a Free Quote";

  const primaryCtaUrl =
    service.heroCtaUrl || service.ctaUrl || `/contact?service=${service.slug}`;

  const secondaryCtaText =
    service.heroCtaSecondary || "Speak to an Engineer";

  const secondaryCtaUrl =
    service.heroCtaSecondaryUrl || "tel:+254722000000";

  const trustIndicators = [
    "NCA Licensed Work",
    "Site Survey Included",
    "Quality Workmanship",
  ];

  return (
    <section className="relative isolate overflow-hidden border-b border-border/60 bg-gradient-to-b from-muted/40 via-background to-background py-6 sm:py-10 lg:py-16">

      {/* Background Pattern */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-12">

        {/* Category Badges - Always First */}
        <div className="mb-5 flex flex-wrap items-center gap-2 sm:mb-7 lg:mb-8">
          {categoryName && (
            <Badge className="rounded-md px-3 py-1.5 text-xs font-semibold uppercase tracking-wide">
              {categoryName}
            </Badge>
          )}

          <Badge
            variant="outline"
            className="gap-1.5 rounded-md border-border bg-background/80 px-3 py-1.5 text-xs font-medium"
          >
            <ShieldCheck className="size-3.5 text-emerald-500" />
            NCA Certified
          </Badge>
        </div>

        {/* Main Hero Grid */}
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20 lg:items-start lg:-mt-8">

          {/* Hero Image - Second on Mobile */}
          <div className="order-1 min-w-0 lg:order-2">

            <div className="relative">

              {/* Decorative Glow */}
              <div className="absolute -inset-2 -z-10 rounded-md bg-primary/70 blur-xs" />

              {/* Main Media */}
              <div className="relative aspect-[5/4] overflow-hidden rounded-xl border border-border/70 bg-muted shadow-xl sm:aspect-[16/10] lg:aspect-[5/4]">

                {service.heroMediaType === "video" &&
                service.heroMediaUrl ? (
                  <video
                    src={service.heroMediaUrl}
                    poster={service.heroVideoThumbnail || service.coverImage}
                    controls
                    playsInline
                    preload="metadata"
                    aria-label={mediaAlt}
                    className="size-full object-cover"
                  />
                ) : (
                  <Image
                    src={mediaUrl}
                    alt={mediaAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.09]"
                  />
                )}

                {/* Image Overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                {/* Image Label */}
                <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-lg border border-white/20 bg-black/55 px-3 py-2 text-[11px] font-medium text-white shadow-lg backdrop-blur-md sm:bottom-4 sm:left-4 sm:text-xs">
                  <ShieldCheck className="size-4 shrink-0 text-emerald-400" />
                  Professional & Certified Work
                </div>

              </div>

              {/* Experience Badge */}
              <div className="absolute -bottom-4 right-3 flex items-center gap-2.5 rounded-xl border border-border bg-card/95 p-2.5 shadow-lg backdrop-blur-md sm:-bottom-5 sm:right-6 sm:gap-3 sm:p-3.5">

                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-base font-extrabold text-primary-foreground sm:size-12 sm:text-lg">
                  10+
                </div>

                <div>
                  <p className="text-xs font-bold text-foreground sm:text-sm">
                    Years Experience
                  </p>
                  <p className="text-[10px] text-muted-foreground sm:text-xs">
                    Certified Kenyan Projects
                  </p>
                </div>

              </div>

            </div>
          </div>

          {/* Service Information */}
          <div className="order-2 min-w-0 space-y-5 pt-2 lg:space-y-6 lg:pt-0 lg:order-1">

            {/* Subtitle */}
            <p className="text-xs font-bold uppercase leading-relaxed tracking-[0.15em] text-accent sm:text-sm lg:mt-4 mb-4 ">
              {heroSubtitle}
            </p>

            {/* Heading */}
            <h1 className="text-3xl font-extrabold leading-[1.13] tracking-tight text-primary sm:text-4xl md:text-5xl lg:text-5xl">
              {heroTitle}
            </h1>

            {/* Description */}
            <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              {heroDescription}
            </p>

               {/* CTA Buttons */}
            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">

              <Link
                href={primaryCtaUrl}
                className={buttonVariants({
                  size: "lg",
                  className:
                    "h-12 w-full gap-2 px-6 text-sm font-semibold shadow-md shadow-primary/15 sm:w-auto sm:px-7",
                })}
              >
                {primaryCtaText}
                <ArrowRight className="size-4" />
              </Link>

              <Link
                href={secondaryCtaUrl}
                className={buttonVariants({
                  variant: "accent",
                  size: "lg",
                  className:
                    "h-12 w-full gap-2 px-6 text-sm font-semibold sm:w-auto",
                })}
              >
               
                {secondaryCtaText}
                 <ArrowRight className="size-4" />
              </Link>

            </div>

            {/* Pricing */}
            {(service.startingPrice || service.pricingNote) && (
              <div className="flex w-fit max-w-full items-center gap-3 rounded-xl border border-border bg-card p-3.5 shadow-sm sm:p-4">

                <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <HardHat className="size-5" />
                </div>

                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {service.startingPrice
                      ? "Starting Price"
                      : "Estimated Investment"}
                  </p>

                  <p className="text-lg font-bold text-foreground sm:text-xl">
                    {service.startingPrice ? (
                      <>
                        <span className="mr-1 text-sm font-medium text-muted-foreground">
                          {service.currency || "KES"}
                        </span>
                        {service.startingPrice.toLocaleString()}
                      </>
                    ) : (
                      "Custom Quotation"
                    )}
                  </p>

                  {service.pricingNote && (
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                      {service.pricingNote}
                    </p>
                  )}
                </div>

              </div>
            )}

         

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 gap-x-3 gap-y-3 border-t border-border/70 pt-5 sm:grid-cols-3 sm:gap-x-4">

              {trustIndicators.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2 text-xs font-medium leading-relaxed text-muted-foreground"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                  <span>{item}</span>
                </div>
              ))}

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
