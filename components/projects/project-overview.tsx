"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  Check,
  Clock3,
  Download,
  MapPin,
  Phone,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { RichText } from "@/components/ui/rich-text";
import { ProjectData } from "./project-types";

interface ProjectOverviewProps {
  project: ProjectData;
}

const statusLabels: Record<string, string> = {
  planning: "Planning & Permitting",
  in_progress: "In Progress",
  completed: "Completed",
  on_hold: "On Hold",
  cancelled: "Cancelled",
};

export function ProjectOverview({ project }: ProjectOverviewProps) {
  const facts: { icon: LucideIcon; label: string; value: string }[] = [];
  if (project.clientName)
    facts.push({ icon: Users, label: "Client", value: project.clientName });
  if (project.location)
    facts.push({ icon: MapPin, label: "Location", value: project.location });
  if (project.projectDuration)
    facts.push({
      icon: Calendar,
      label: "Duration",
      value: project.projectDuration,
    });
  if (project.projectStatus)
    facts.push({
      icon: Check,
      label: "Status",
      value: statusLabels[project.projectStatus] || project.projectStatus,
    });
  if (project.areaServed?.length)
    facts.push({
      icon: MapPin,
      label: "Areas Served",
      value: project.areaServed.join(", "),
    });

  const deliveryPoints = [
    "Full statutory approvals and NCA-compliant documentation",
    "Dedicated site management and weekly progress reporting",
    "Quality assurance checks at every construction phase",
    "Structured handover with maintenance guidance",
  ];

  return (
    <section className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT: Main Content */}
          <main className="min-w-0 lg:col-span-8">
            <section>
              <div className="mb-8 flex items-center gap-3">
                <span className="h-8 w-1 bg-primary" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                  Project Overview
                </span>
              </div>

              <h2 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">
                <span className="text-primary">Case Study & </span>
                <span className="text-accent">Scope of Work</span>
              </h2>

              <p className="mt-4 max-w-3xl text-base leading-8 text-muted-foreground">
                {project.summary}
              </p>

              <div className="service-overview-content mt-6 min-w-0">
                <RichText
                  content={project.description}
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

            {/* Delivery Standards */}
            <section className="mt-20 border-t border-border pt-12 sm:mt-24 sm:pt-16">
              <div className="mb-12">
                <div className="mb-5 flex items-center gap-3">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                    Our Delivery Standard
                  </span>
                  <span className="h-px w-12 bg-primary/40" />
                </div>

                <h3 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
                  <span className="text-primary">Built to the Same</span>{" "}
                  <span className="text-accent">High Standard.</span>
                </h3>

                <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
                  Every Joric Builders project follows a structured delivery
                  process — from approvals and procurement through construction
                  to handover.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {deliveryPoints.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-3 rounded-md border border-border/70 bg-card p-4"
                  >
                    <div className="mt-0.5 flex size-5 shrink-0 items-center justify-center bg-accent/10 text-accent">
                      <Check className="size-3" />
                    </div>
                    <span className="text-sm leading-6 text-muted-foreground">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Useful Links */}
            {project.usefulLinks && project.usefulLinks.length > 0 && (
              <section className="mt-20 border-t border-border pt-12 sm:mt-24 sm:pt-16">
                <div className="mb-8">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                      Further Reading
                    </span>
                    <span className="h-px w-12 bg-accent/50" />
                  </div>

                  <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    <span className="text-primary">Project</span>{" "}
                    <span className="text-accent">Resources</span>
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    Documents, approvals, and references related to this
                    project.
                  </p>
                </div>

                <div className="divide-y divide-border border-y border-border">
                  {[...project.usefulLinks]
                    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
                    .map((link, index) => (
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
            {/* Project Facts Panel */}
            <div className="border border-border bg-card">
              <div className="flex items-center justify-between border-b border-border px-5 py-4 sm:px-6">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                  Project Facts
                </span>
                <Building2 className="size-4 text-accent" />
              </div>

              <div className="p-5 sm:p-6">
                {facts.length > 0 ? (
                  <dl className="space-y-4">
                    {facts.map((fact) => (
                      <div
                        key={fact.label}
                        className="flex items-start gap-3 border-b border-border/60 pb-4 last:border-b-0 last:pb-0"
                      >
                        <fact.icon className="mt-0.5 size-4 shrink-0 text-accent" />
                        <div className="min-w-0">
                          <dt className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                            {fact.label}
                          </dt>
                          <dd className="mt-0.5 text-sm font-semibold text-foreground">
                            {fact.value}
                          </dd>
                        </div>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Project details will appear here as they are published.
                  </p>
                )}

                {(project.projectValue || project.currency) && (
                  <div className="mt-5 rounded-md bg-primary/5 p-4">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
                      Contract Value
                    </p>
                    <p className="mt-1 text-2xl font-black tracking-tight text-primary">
                      {project.currency || "KES"}{" "}
                      {project.projectValue?.toLocaleString() ?? "—"}
                    </p>
                  </div>
                )}

                <Link
                  href={`/contact?project=${encodeURIComponent(project.slug)}`}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "mt-6 flex w-full items-center justify-center gap-2 rounded-none font-bold",
                  )}
                >
                  Inquire About This Project
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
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
                    Want something similar?
                  </p>
                  <h3 className="text-base font-bold text-primary">
                    Talk to Our Team
                  </h3>
                </div>
              </div>

              <p className="mt-5 text-sm leading-7 text-muted-foreground">
                Planning a construction project? Our team will review your
                requirements and prepare a tailored proposal.
              </p>

              <a
                href="tel:+254745114480"
                className="group mt-5 flex items-center justify-between border border-border bg-background px-4 py-3 transition-colors hover:border-accent"
              >
                <span className="text-sm font-bold text-primary transition-colors group-hover:text-accent">
                  +254 745 114 480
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
                Projects are undertaken with consideration for applicable
                National Construction Authority (NCA) regulations, Kenya
                Bureau of Standards (KEBS), and relevant county building
                requirements.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
