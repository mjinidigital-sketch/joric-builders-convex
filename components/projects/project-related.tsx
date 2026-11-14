
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Grid2X2, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ProjectData } from "./project-types";

interface ProjectRelatedProps {
  relatedProjects?: ProjectData[];
  currentSlug: string;
}

export function ProjectRelated({
  relatedProjects,
  currentSlug,
}: ProjectRelatedProps) {
  const filtered = (relatedProjects || [])
    .filter((item) => item.slug !== currentSlug)
    .slice(0, 3);

  if (filtered.length === 0) return null;

  return (
    <section className="relative overflow-hidden border-y border-border/60 bg-muted/20 py-16 sm:py-20 lg:py-24">
      {/* Decorative accents */}
      <div className="pointer-events-none absolute -right-32 -top-32 size-80 rounded-full bg-primary/[0.04] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 size-80 rounded-full bg-accent/[0.06] blur-3xl" />

      <div className="container relative mx-auto px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-6 sm:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Badge
              variant="outline"
              className="mb-4 gap-2 rounded-full border-primary/20 bg-primary/5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-primary"
            >
              <Sparkles className="size-3.5 text-accent" />
              Complementary Capabilities
            </Badge>

            <h2 className="text-3xl font-bold text-primary sm:text-4xl lg:text-5xl">
              Explore Our Related{" "}
              <span className="text-accent">Projects.</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
              Discover more of our completed work designed to work together,
              deliver better results, and meet your project requirements.
            </p>
          </div>

          <Link
            href="/projects"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "group h-11 w-fit shrink-0 gap-2 rounded-lg border-primary/20 bg-background px-5 font-semibold transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground"
            )}
          >
            <Grid2X2 className="size-4" />
            All Projects
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Related Projects */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, index) => {
            const categoryName =
              item.category?.name || item.categoryName;

            const cover =
              item.coverImage ||
              item.heroMediaUrl ||
              "/images/projects/bio-digesta/bio-digester-1.webp";

            const serviceUrl = `/projects/${item.slug}`;

            return (
              <Card
                key={item.slug}
                className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border/70 bg-card p-0 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
              >
                {/* Image */}
                <Link
                  href={serviceUrl}
                  aria-label={`Explore ${item.title}`}
                  className="relative block aspect-[16/10] overflow-hidden bg-muted"
                >
                  <Image
                    src={cover}
                    alt={item.coverImageAlt || item.title}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Image overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/5 transition-opacity duration-300 group-hover:from-black/80" />

                  {/* Category */}
                  {categoryName && (
                    <div className="absolute left-4 top-4">
                      <Badge className="rounded-md border border-white/20 bg-black/45 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm backdrop-blur-md hover:bg-black/55">
                        {categoryName}
                      </Badge>
                    </div>
                  )}

                  {/* Location / Status */}
                  {(item.location || item.projectStatus) && (
                    <div className="absolute bottom-4 left-4">
                      <span className="inline-flex items-center rounded-md border border-white/20 bg-primary px-3 py-2 text-xs font-semibold text-white backdrop-blur-md">
                        {item.location ||
                          (item.projectStatus === "completed"
                            ? "Completed"
                            : "In Progress")}
                      </span>
                    </div>
                  )}

                  {/* Explore icon */}
                  <div className="absolute bottom-4 right-4 flex size-10 translate-y-2 items-center justify-center rounded-full bg-accent text-accent-foreground opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="size-5" />
                  </div>
                </Link>

                {/* Content */}
                <CardContent className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex-1 space-y-3">
                    <h3 className="text-lg font-bold leading-snug tracking-tight text-primary transition-colors duration-200 group-hover:text-accent sm:text-xl">
                      <Link href={serviceUrl}>
                        {item.title}
                      </Link>
                    </h3>

                    <p className="line-clamp-3 text-sm leading-7 text-muted-foreground">
                      {item.summary}
                    </p>
                  </div>

                  {/* Footer */}
                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-border/70 pt-4">
                    <Link
                      href={serviceUrl}
                      className="group/link inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-accent"
                    >
                      Explore Project
                      <ArrowRight className="size-4 transition-transform duration-200 group-hover/link:translate-x-1" />
                    </Link>

                    <Link
                      href={`/contact?project=${encodeURIComponent(item.slug)}`}
                      className={cn(
                        buttonVariants({ variant: "accent", size: "sm" }),
                        "h-10 px-6 rounded-md font-semibold transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground"
                      )}
                    >
                      Inquire
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-md border border-accent/15 bg-accent/[0.04] p-6 sm:flex-row sm:px-8">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Sparkles className="size-5" />
            </div>

            <div>
              <h3 className="font-bold text-foreground">
                Looking for something specific?
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                Lets discuss your project and find the right solution.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className={cn(
              buttonVariants(),
              "h-11 w-full shrink-0 gap-2 rounded-lg bg-primary px-6 font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 sm:w-auto"
            )}
          >
            Talk to Our Team
            <ArrowRight className="size-4 text-accent" />
          </Link>
        </div>
      </div>
    </section>
  );
}
