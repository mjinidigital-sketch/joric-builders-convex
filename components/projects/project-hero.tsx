"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  HardHat,
  MapPin,
  ShieldCheck,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { ProjectData } from "./project-types";

interface ProjectHeroProps {
  project: ProjectData;
}

const statusLabels: Record<string, string> = {
  planning: "Planning",
  in_progress: "In Progress",
  completed: "Completed",
  on_hold: "On Hold",
  cancelled: "Cancelled",
};

export function ProjectHero({ project }: ProjectHeroProps) {
  const categoryName = project.category?.name || project.categoryName;

  const heroTitle = project.heroTitle || project.title;

  const heroSubtitle =
    project.heroSubtitle ||
    "Completed Construction Project — Joric Builders Portfolio";

  const heroDescription = project.heroDescription || project.summary;

  const mediaUrl =
    project.heroMediaUrl ||
    project.coverImage ||
    "/images/services/bio-digesta/bio-digester-1.webp";

  const mediaAlt =
    project.heroMediaAlt || project.coverImageAlt || project.title;

  const primaryCtaText =
    project.heroCta || project.ctaText || "Start a Similar Project";

  const primaryCtaUrl =
    project.heroCtaUrl ||
    project.ctaUrl ||
    `/contact?project=${project.slug}`;

  const secondaryCtaText = project.heroCtaSecondary || "View Our Services";

  const secondaryCtaUrl = project.heroCtaSecondaryUrl || "/services";

  const trustIndicators = [
    project.location ? `Located in ${project.location}` : "Nairobi, Kenya",
    project.clientName ? `Client: ${project.clientName}` : "Verified Client Work",
    project.projectDuration
      ? `Duration: ${project.projectDuration}`
      : "On-Time Delivery",
  ];

  return (
    <section className="relative isolate overflow-hidden border-b border-border/60 bg-gradient-to-b from-muted/40 via-background to-background py-6 sm:py-10 lg:py-16">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        {/* Badges */}
        <div className="mb-5 flex flex-wrap items-center gap-2 sm:mb-7 lg:mb-8">
          {categoryName && (
            <Badge className="rounded-md px-3 py-1.5 text-xs font-semibold uppercase tracking-wide">
              {categoryName}
            </Badge>
          )}

          {project.projectStatus && (
            <Badge
              variant="outline"
              className="gap-1.5 rounded-md border-border bg-background/80 px-3 py-1.5 text-xs font-medium"
            >
              <ShieldCheck className="size-3.5 text-emerald-500" />
              {statusLabels[project.projectStatus] || project.projectStatus}
            </Badge>
          )}
        </div>

        {/* Main Hero Grid */}
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20 lg:items-start lg:-mt-8">
          {/* Hero Image */}
          <div className="order-1 min-w-0 lg:order-2">
            <div className="relative">
              <div className="absolute -inset-2 -z-10 rounded-md bg-primary/70 blur-xs" />

              <div className="relative aspect-[5/4] overflow-hidden rounded-xl border border-border/70 bg-muted shadow-xl sm:aspect-[16/10] lg:aspect-[5/4]">
                {project.heroMediaType === "video" && project.heroMediaUrl ? (
                  <video
                    src={project.heroMediaUrl}
                    poster={project.heroVideoThumbnail || project.coverImage}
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

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-lg border border-white/20 bg-black/55 px-3 py-2 text-[11px] font-medium text-white shadow-lg backdrop-blur-md sm:bottom-4 sm:left-4 sm:text-xs">
                  <ShieldCheck className="size-4 shrink-0 text-emerald-400" />
                  Completed by Joric Builders
                </div>
              </div>

              {/* Experience Badge */}
              <div className="absolute -bottom-4 right-3 flex items-center gap-2.5 rounded-xl border border-border bg-card/95 p-2.5 shadow-lg backdrop-blur-md sm:-bottom-5 sm:right-6 sm:gap-3 sm:p-3.5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-base font-extrabold text-primary-foreground sm:size-12 sm:text-lg">
                  {project.isFeatured ? "★" : "10+"}
                </div>
                <div>
                  <p className="text-xs font-bold text-foreground sm:text-sm">
                    {project.isFeatured ? "Featured Project" : "Years Experience"}
                  </p>
                  <p className="text-[10px] text-muted-foreground sm:text-xs">
                    {project.isFeatured
                      ? "Showcased in Our Portfolio"
                      : "Certified Kenyan Projects"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Project Information */}
          <div className="order-2 min-w-0 space-y-5 pt-2 lg:space-y-6 lg:pt-0 lg:order-1">
            <p className="text-xs font-bold uppercase leading-relaxed tracking-[0.15em] text-accent sm:text-sm lg:mt-4 mb-4">
              {heroSubtitle}
            </p>

            <h1 className="text-3xl font-extrabold leading-[1.13] tracking-tight text-primary sm:text-4xl md:text-5xl lg:text-5xl">
              {heroTitle}
            </h1>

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
                  className: "h-12 w-full gap-2 px-6 text-sm font-semibold sm:w-auto",
                })}
              >
                {secondaryCtaText}
                <ArrowRight className="size-4" />
              </Link>
            </div>

            {/* Project Value */}
            {(project.projectValue || project.projectDuration) && (
              <div className="flex w-fit max-w-full items-center gap-3 rounded-xl border border-border bg-card p-3.5 shadow-sm sm:p-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <HardHat className="size-5" />
                </div>

                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {project.projectValue
                      ? "Project Investment"
                      : "Project Duration"}
                  </p>

                  <p className="text-lg font-bold text-foreground sm:text-xl">
                    {project.projectValue ? (
                      <>
                        <span className="mr-1 text-sm font-medium text-muted-foreground">
                          {project.currency || "KES"}
                        </span>
                        {project.projectValue.toLocaleString()}
                      </>
                    ) : (
                      project.projectDuration
                    )}
                  </p>

                  {project.projectDuration && project.projectValue && (
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                      Completed in {project.projectDuration}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Trust Indicators */}
            <div className="grid grid-cols-1 gap-x-3 gap-y-3 border-t border-border/70 pt-5 sm:grid-cols-3 sm:gap-x-4">
              {trustIndicators.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2 text-xs font-medium leading-relaxed text-muted-foreground"
                >
                  {item.startsWith("Located") ? (
                    <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                  )}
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
