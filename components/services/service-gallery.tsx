"use client";

import Image from "next/image";
import { Camera, PlayCircle, ArrowUpRight, Images } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ServiceGalleryItem } from "./service-types";

interface ServiceGalleryProps {
  gallery?: ServiceGalleryItem[];
  serviceTitle: string;
}

export function ServiceGallery({
  gallery,
  serviceTitle,
}: ServiceGalleryProps) {
  if (!gallery?.length) return null;

  const items = [...gallery].sort(
    (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0),
  );

  return (
    <section className="relative overflow-hidden border-y border-border bg-muted/20 py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-6 sm:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex size-9 items-center justify-center border border-primary/20 bg-primary/5 text-primary">
                <Camera className="size-4" />
              </span>

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                Project Showcase
              </span>

              <span className="h-px w-12 bg-accent/50" />
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              <span className="text-primary">{serviceTitle}</span>{" "}
              <span className="text-accent">in Action.</span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              Explore our completed installations, fabricated deliverables,
              and project work for residential and commercial clients across
              Kenya.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3 border-t border-border pt-5 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
            <Images className="size-5 text-accent" />

            <div>
              <p className="text-2xl font-bold leading-none tabular-nums text-primary">
                {String(items.length).padStart(2, "0")}
              </p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                Gallery Items
              </p>
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {items.map((item, idx) => (
            <div
              key={item.mediaUrl || idx}
              className="group relative isolate aspect-[4/3] min-w-0 overflow-hidden border border-border bg-muted"
            >
              {/* Image */}
              <Image
                src={item.mediaUrl}
                alt={
                  item.altText ||
                  `${serviceTitle} project showcase ${idx + 1}`
                }
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Subtle Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

              {/* Image Number */}
              <div className="absolute left-4 top-4 flex size-9 items-center justify-center border border-white/30 bg-black/30 text-xs font-bold tabular-nums text-white backdrop-blur-sm">
                {String(idx + 1).padStart(2, "0")}
              </div>

              {/* Media Type */}
              {item.mediaType === "video" && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex size-14 items-center justify-center border border-white/50 bg-primary/90 text-white shadow-xl backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-accent">
                    <PlayCircle className="size-7" />
                  </div>
                </div>
              )}

              {/* Caption */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                <div className="min-w-0">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
                    Project {String(idx + 1).padStart(2, "0")}
                  </p>

                  {(item.caption || item.altText) && (
                    <p className="line-clamp-2 text-sm font-semibold leading-6 text-white">
                      {item.caption || item.altText}
                    </p>
                  )}
                </div>

                <span className="flex size-9 shrink-0 items-center justify-center border border-white/30 text-white transition-all duration-300 group-hover:border-accent group-hover:bg-accent">
                  <ArrowUpRight className="size-4" />
                </span>
              </div>

              {/* Accent Border */}
              <div className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}