
"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Filter,
  HardHat,
  Search,
  Sparkles,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import {
  SEED_SERVICES,
  SEED_CATEGORIES,
} from "@/convex/seedServicesData";

import { ServiceData } from "./services/service-types";

interface ServicesCardsProps {
  initialServices?: ServiceData[];
  limit?: number;
  showCategoryFilter?: boolean;
  showSearch?: boolean;
  title?: string;
  subtitle?: string;
}

export function ServicesCards({
  initialServices,
  limit,
  showCategoryFilter = true,
  showSearch = true,
  title = "Our Construction Services",
  subtitle = "Engineered building solutions, certified precast products, and turnkey construction delivered across Kenya.",
}: ServicesCardsProps) {
  const liveServices = useQuery(api.services.listPublished, {});

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Resolve services from Convex, initial props, or seed data.
  const services: ServiceData[] = useMemo(() => {
    if (liveServices && liveServices.length > 0) {
      return liveServices as unknown as ServiceData[];
    }

    if (initialServices?.length) {
      return initialServices;
    }

    return SEED_SERVICES.map((service) => ({
      ...service,
      status: "published" as const,
      categoryName:
        SEED_CATEGORIES.find(
          (category) => category.slug === service.categorySlug
        )?.name || service.categorySlug,
    })) as ServiceData[];
  }, [liveServices, initialServices]);

  // Build unique categories.
  const categories = useMemo(() => {
    const map = new Map<string, string>();

    map.set("all", "All Services");

    for (const category of SEED_CATEGORIES) {
      map.set(category.slug, category.name);
    }

    for (const service of services) {
      const slug = service.category?.slug || service.categorySlug;
      const name = service.category?.name || service.categoryName;

      if (slug && name && !map.has(slug)) {
        map.set(slug, name);
      }
    }

    return Array.from(map.entries()).map(([slug, name]) => ({
      slug,
      name,
    }));
  }, [services]);

  // Search and filter services.
  const filteredServices = useMemo(() => {
    let result = services;

    if (selectedCategory !== "all") {
      result = result.filter((service) => {
        const categorySlug =
          service.category?.slug || service.categorySlug;

        return categorySlug === selectedCategory;
      });
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();

      result = result.filter((service) => {
        return (
          service.title.toLowerCase().includes(query) ||
          service.summary.toLowerCase().includes(query) ||
          service.excerpt?.toLowerCase().includes(query) ||
          service.categoryName?.toLowerCase().includes(query) ||
          service.category?.name?.toLowerCase().includes(query)
        );
      });
    }

    result = [...result].sort((a, b) => {
      if (a.isFeatured && !b.isFeatured) return -1;
      if (!a.isFeatured && b.isFeatured) return 1;

      return (a.sortOrder ?? 0) - (b.sortOrder ?? 0);
    });

    if (limit && limit > 0) {
      result = result.slice(0, limit);
    }

    return result;
  }, [services, selectedCategory, searchQuery, limit]);

  const hasActiveFilters =
    selectedCategory !== "all" || searchQuery.trim().length > 0;

  const resetFilters = () => {
    setSelectedCategory("all");
    setSearchQuery("");
  };

  return (
    <section className="relative overflow-hidden bg-background py-14 sm:py-20 lg:py-24">
      {/* Subtle decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 size-96 rounded-full bg-primary/5 blur-3xl"
      />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto mb-8 max-w-5xl text-center ">
     
       <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-primary sm:text-4xl lg:text-5xl">
  {title} <span className="text-accent">Solutions</span>
</h2>

          <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-accent" />

         

       
        </div>

        {/* Search & Filters */}
        {(showCategoryFilter || showSearch) && (
          <div className="mx-auto mb-10 max-w-5xl space-y-5 -mt-2">
            {/* Search */}
            {showSearch && (
              <div className="mx-auto max-w-3xl">
                <div className="group relative">
                  <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary" />

                  <Input
                    type="search"
                    placeholder="Search services, products or solutions..."
                    value={searchQuery}
                    onChange={(event) =>
                      setSearchQuery(event.target.value)
                    }
                    className="h-12 rounded-xl border-border/70 bg-card pl-11 pr-12 text-sm shadow-sm transition-all placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/15"
                  />

                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                    >
                      <X className="size-4" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Category filters */}
            {showCategoryFilter && (
              <div className="flex flex-col items-center gap-3">
                <div className="flex w-full items-center justify-center gap-2 overflow-x-auto pb-2 no-scrollbar">
                  {categories.map((category) => {
                    const isActive =
                      selectedCategory === category.slug;

                    return (
                      <button
                        key={category.slug}
                        type="button"
                        onClick={() =>
                          setSelectedCategory(category.slug)
                        }
                        aria-pressed={isActive}
                        className={`inline-flex shrink-0 items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-bold transition-all duration-200 sm:text-sm ${
                          isActive
                            ? "border-primary bg-accent text-primary-foreground shadow-md shadow-primary/15"
                            : "border-border/70 bg-card text-muted-foreground hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
                        }`}
                      >
                        {isActive && (
                          <Check className="size-3.5" />
                        )}
                        {category.name}
                      </button>
                    );
                  })}
                </div>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:text-accent"
                  >
                    <X className="size-3.5" />
                    Clear all filters
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {/* Results summary */}
        <div className="mb-5 flex items-center justify-between gap-3 border-b border-border/60 pb-4">
          <div className="flex items-center gap-2 text-sm">
            <Filter className="size-4 text-primary" />
            <span className="font-bold text-foreground">
              {filteredServices.length}
            </span>
            <span className="text-muted-foreground">
              {filteredServices.length === 1 ? "service" : "services"} found
            </span>
          </div>

          {hasActiveFilters && (
            <span className="rounded-md bg-accent/10 px-2.5 py-1 text-[11px] font-bold text-accent">
              Filters applied
            </span>
          )}
        </div>

        {/* Empty State */}
        {filteredServices.length === 0 && (
          <div className="mx-auto flex max-w-md flex-col items-center py-16 text-center">
            <div className="mb-5 flex size-16 items-center justify-center rounded-2xl border border-primary/15 bg-primary/5 text-primary">
              <Search className="size-7" />
            </div>

            <h3 className="text-xl font-bold text-foreground">
              No services found
            </h3>

            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              We couldn&apos;t find any services matching your search.
              Try a different keyword or category.
            </p>

            <Button
              onClick={resetFilters}
              className="mt-6 gap-2 bg-primary text-primary-foreground shadow-sm hover:bg-primary/90"
            >
              <X className="size-4" />
              Reset filters
            </Button>
          </div>
        )}

        {/* Services Grid */}
        {filteredServices.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {filteredServices.map((service) => {
              const categoryName =
                service.category?.name || service.categoryName;

              const cover =
                service.coverImage ||
                service.heroMediaUrl ||
                "/images/services/bio-digesta/bio-digester-1.webp";

              return (
                <Card
                  key={service.slug}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card p-0 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
                >
                  {/* Image */}
                  <Link
                    href={`/services/${service.slug}`}
                    className="relative block aspect-[16/10] overflow-hidden bg-muted"
                    aria-label={`Explore ${service.title}`}
                  >
                    <Image
                      src={cover}
                      alt={service.coverImageAlt || service.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Image overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/5 opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

                    {/* Image badges */}
                    <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                      {categoryName ? (
                        <Badge className="max-w-[70%] truncate border border-white/20 bg-primary px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm backdrop-blur-md hover:bg-black/60">
                          {categoryName}
                        </Badge>
                      ) : (
                        <span />
                      )}

                      {service.isFeatured && (
                        <Badge className="gap-1.5 border-0 bg-accent px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-lg">
                          
                          Featured
                        </Badge>
                      )}
                    </div>

                    {/* Price */}
                    {/* {service.startingPrice && (
                      <div className="absolute bottom-4 left-4">
                        <div className="rounded-lg border border-white/15 bg-primary/95 px-3.5 py-2 text-white shadow-lg backdrop-blur-md">
                          <span className="block text-[9px] font-bold uppercase tracking-widest text-white/75">
                            Starting from
                          </span>
                          <span className="text-sm font-extrabold">
                            {service.currency || "KES"}{" "}
                            {service.startingPrice.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    )} */}

                    {/* View indicator */}
                    <div className="absolute bottom-4 right-4 flex size-9 translate-y-2 items-center justify-center rounded-full bg-accent text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowRight className="size-4" />
                    </div>
                  </Link>

                  {/* Card content */}
                  <CardContent className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex-1 space-y-4">
                      <div>
                        <h3 className="-mt-3 text-lg font-extrabold leading-snug tracking-tight text-primary transition-colors duration-200 group-hover:text-accent sm:text-xl">
                          <Link
                            href={`/services/${service.slug}`}
                            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                          >
                            {service.title}
                          </Link>
                        </h3>

                        <p className="mt-2.5 line-clamp-3 text-sm leading-6 text-muted-foreground">
                          {service.summary}
                        </p>
                      </div>

                      {/* Features */}
                      {service.features &&
                        service.features.length > 0 && (
                          <div className="space-y-2 border-t border-border/60 pt-2">
                            {service.features
                              .slice(0, 3)
                              .map((feature, index) => (
                                <div
                                  key={`${service.slug}-${index}`}
                                  className="flex items-start gap-2.5 text-xs leading-5 text-muted-foreground"
                                >
                                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                                  <span className="line-clamp-1">
                                    {feature.title}
                                  </span>
                                </div>
                              ))}
                          </div>
                        )}
                    </div>

                    {/* Card actions */}
                    <div className="mt-2 flex items-center gap-2 border-t border-border/60 pt-4">
                      <Link
                        href={`/contact?service=${service.slug}`}
                        className={buttonVariants({
                          variant: "outline",
                          size: "sm",
                          className:
                            "h-10 flex-1 rounded-lg border border-brand-accent px-2 text-xs font-bold text-brand-accent transition-all hover:border-accent/90 hover:bg-accent/5 hover:text-accent/90 sm:px-3",
                        })}
                      >
                        Request Quote
                      </Link>

                      <Link
                        href={`/services/${service.slug}`}
                        className={buttonVariants({
                          variant: "default",
                          size: "sm",
                          className:
                            "h-10 flex-1 gap-1.5 rounded-lg bg-primary px-2 text-xs font-bold text-primary-foreground shadow-sm shadow-primary/15 transition-all hover:bg-primary/90 sm:px-3",
                        })}
                      >
                        View Details
                        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {/* Bottom CTA */}
        {filteredServices.length > 0 && (
          <div className="mt-4 flex flex-col items-center justify-between gap-5 rounded-2xl border border-primary/15 bg-primary/[0.035] p-6 sm:flex-row sm:p-8">
            <div className="flex items-start gap-4">
              <div className="hidden size-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent sm:flex">
                <HardHat className="size-6" />
              </div>

              <div>
                <h3 className="text-lg font-extrabold text-foreground">
                  Need a custom construction solution?
                </h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Talk to our team about your project requirements and
                  get a tailored quotation.
                </p>
              </div>
            </div>

            <Button
              variant="accent"
              className="flex flex-row h-11 w-full text-xs shrink-0 gap-2 rounded-md bg-accent px-6 font-medium text-primary-foreground shadow-sm hover:bg-primary/90 sm:w-auto"
            >
              <Link href="/contact">
                Talk to Our Team
               
              </Link>
               <ArrowRight className="size-4" />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

export default ServicesCards;
