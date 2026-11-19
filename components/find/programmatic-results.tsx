import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  Clock3,
  MapPin,
  Newspaper,
  Phone,
  Sparkles,
  Tag,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export interface FindResultItem {
  _id: string;
  type: "service" | "project" | "article";
  title: string;
  slug: string;
  summary: string;
  excerpt?: string;
  keywords?: string[];
  categoryName?: string;
  isFeatured?: boolean;
  heroImage?: string;
  areaServed?: string;
  location?: string;
  publishedAt?: number;
  readingTime?: number;
}

export interface FindSettings {
  siteName: string;
  siteTagline: string;
  siteDescription: string;
  phone: string;
  whatsapp?: string;
  email: string;
  address: string;
  licenseNumber?: string;
  businessRegistration?: string;
  defaultMetaImage?: string | null;
}

export interface FindPageData {
  query: string;
  matchQuery: string;
  services: FindResultItem[];
  projects: FindResultItem[];
  articles: FindResultItem[];
  totalCount: number;
  featuredImage: string | null;
  settings: FindSettings;
}

interface ProgrammaticResultsProps {
  data: FindPageData;
  displayQuery: string;
  location: string;
}

function itemLink(item: FindResultItem) {
  switch (item.type) {
    case "service":
      return `/services/${item.slug}`;
    case "project":
      return `/projects/${item.slug}`;
    case "article":
      return `/articles/${item.slug}`;
  }
}

function ResultCard({ item }: { item: FindResultItem }) {
  const link = itemLink(item);

  return (
    <Card className="group overflow-hidden rounded-xl border border-border bg-card transition-all duration-200 hover:border-primary/50 hover:shadow-md">
      <Link href={link} className="block">
        <div className="relative h-44 w-full overflow-hidden bg-muted">
          {item.heroImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.heroImage}
              alt={item.title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/5 to-primary/15">
              {item.type === "service" ? (
                <Wrench className="size-10 text-primary/40" />
              ) : item.type === "project" ? (
                <Building2 className="size-10 text-[#F88711]/40" />
              ) : (
                <Newspaper className="size-10 text-emerald-600/40" />
              )}
            </div>
          )}
          {item.isFeatured && (
            <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#F88711]/90 px-2.5 py-0.5 text-[11px] font-bold text-white">
              <Sparkles className="size-3" />
              Featured
            </span>
          )}
        </div>
      </Link>
      <CardContent className="p-5">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-800 dark:border-sky-800/40 dark:bg-sky-950/50 dark:text-sky-300">
            {item.type === "service" ? (
              <Wrench className="size-3" />
            ) : item.type === "project" ? (
              <Building2 className="size-3" />
            ) : (
              <Newspaper className="size-3" />
            )}
            {item.categoryName ||
              (item.type === "service"
                ? "Service"
                : item.type === "project"
                  ? "Project"
                  : "Guide")}
          </span>
        </div>

        <Link
          href={link}
          className="group/title inline-block text-base font-bold text-foreground transition-colors hover:text-primary"
        >
          <span className="line-clamp-2">{item.title}</span>
        </Link>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {item.excerpt || item.summary}
        </p>

        {item.keywords && item.keywords.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {item.keywords.slice(0, 3).map((kw) => (
              <span
                key={kw}
                className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
              >
                <Tag className="mr-1 size-2.5 opacity-60" />
                {kw}
              </span>
            ))}
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          {item.type === "project" && (item.areaServed || item.location) && (
            <span className="flex items-center gap-1.5">
              <MapPin className="size-3.5 text-[#F88711]" />
              {item.areaServed || item.location}
            </span>
          )}
          {item.type === "article" && item.publishedAt && (
            <span className="flex items-center gap-1.5">
              <CalendarDays className="size-3.5 text-primary" />
              {new Date(item.publishedAt).toLocaleDateString("en-KE", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          )}
          {item.type === "article" && item.readingTime && (
            <span className="flex items-center gap-1.5">
              <Clock3 className="size-3.5 text-primary" />
              {item.readingTime} min read
            </span>
          )}
          <Link
            href={link}
            className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-primary transition-transform group-hover:translate-x-0.5"
          >
            {item.type === "service"
              ? "Explore Service"
              : item.type === "project"
                ? "View Project"
                : "Read Guide"}
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

function SectionHeading({
  icon,
  title,
  subtitle,
  href,
  hrefLabel,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  href: string;
  hrefLabel: string;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <div className="mb-1 flex items-center gap-2 text-primary">
          {icon}
          <span className="text-xs font-bold uppercase tracking-wider">
            {subtitle}
          </span>
        </div>
        <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
          {title}
        </h2>
      </div>
      <Link
        href={href}
        className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition-transform hover:translate-x-0.5"
      >
        {hrefLabel}
        <ArrowRight className="size-4" />
      </Link>
    </div>
  );
}

export default function ProgrammaticResults({
  data,
  displayQuery,
  location,
}: ProgrammaticResultsProps) {
  const { settings } = data;
  const queryHasLocation = displayQuery
    .toLowerCase()
    .includes(location.toLowerCase());
  const inLocation =
    location !== "Kenya" && !queryHasLocation ? ` in ${location}` : "";

  const credentials: string[] = [];
  if (settings.licenseNumber) credentials.push(`licensed (${settings.licenseNumber})`);
  if (settings.businessRegistration)
    credentials.push(`reg. ${settings.businessRegistration}`);

  return (
    <div className="space-y-16">
      {/* ── Dynamic intro (unique copy per query) ─────────────── */}
      <section className="rounded-2xl border border-border bg-gradient-to-br from-primary/5 via-background to-[#F88711]/5 p-6 sm:p-10">
        <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">
          {settings.siteName} — {settings.siteTagline}
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          {displayQuery}
          {inLocation}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">
          Looking for {displayQuery.toLowerCase()}
          {inLocation.toLowerCase()}? {settings.siteName} connects you with{" "}
          {data.services.length > 0 &&
            `${data.services.length} specialist service${data.services.length === 1 ? "" : "s"}`}
          {data.services.length > 0 && data.projects.length > 0 && ", "}
          {data.projects.length > 0 &&
            `${data.projects.length} completed project${data.projects.length === 1 ? "" : "s"} `}
          {data.articles.length > 0 &&
            `and ${data.articles.length} expert guide${data.articles.length === 1 ? "" : "s"}`}{" "}
          matching your search. {settings.siteDescription}
          {credentials.length > 0 &&
            ` As a ${credentials.join(" and ")} contractor, we deliver compliant, on-time construction across Kenya.`}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            render={<Link href="/contact" />}
            nativeButton={false}
            size="lg"
          >
            Get a Free Quote
            <ArrowRight className="ml-1.5 size-4" />
          </Button>
          {settings.phone && (
            <Button
              render={<Link href={`tel:${settings.phone.replace(/\s/g, "")}`} />}
              nativeButton={false}
              variant="outline"
              size="lg"
            >
              <Phone className="mr-1.5 size-4" />
              {settings.phone}
            </Button>
          )}
        </div>
      </section>

      {/* ── Services (commercial intent) ──────────────────────── */}
      {data.services.length > 0 && (
        <section>
          <SectionHeading
            icon={<Wrench className="size-4" />}
            subtitle="What we do"
            title={`${displayQuery} Services`}
            href="/services"
            hrefLabel="All services"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.services.map((s) => (
              <ResultCard key={`s-${s._id}`} item={s} />
            ))}
          </div>
        </section>
      )}

      {/* ── Completed Projects (social proof) ─────────────────── */}
      {data.projects.length > 0 && (
        <section>
          <SectionHeading
            icon={<Building2 className="size-4" />}
            subtitle="Our work"
            title={`Completed ${displayQuery} Projects`}
            href="/projects"
            hrefLabel="All projects"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.projects.map((p) => (
              <ResultCard key={`p-${p._id}`} item={p} />
            ))}
          </div>
        </section>
      )}

      {/* ── Guides / Posts (informational intent) ─────────────── */}
      {data.articles.length > 0 && (
        <section>
          <SectionHeading
            icon={<Newspaper className="size-4" />}
            subtitle="Learn more"
            title={`${displayQuery} Guides & Insights`}
            href="/articles"
            hrefLabel="All articles"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.articles.map((a) => (
              <ResultCard key={`a-${a._id}`} item={a} />
            ))}
          </div>
        </section>
      )}

      {/* ── Bottom CTA ────────────────────────────────────────── */}
      <section className="rounded-2xl bg-primary p-8 text-center text-primary-foreground sm:p-10">
        <h2 className="text-2xl font-bold sm:text-3xl">
          Ready to start your {displayQuery.toLowerCase()} project?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-primary-foreground/80">
          {settings.siteName} — {settings.siteTagline}. Based in{" "}
          {location}
          {settings.address ? `, ${settings.address}` : ""}.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button
            render={<Link href="/contact" />}
            nativeButton={false}
            size="lg"
            variant="secondary"
          >
            Request a Quote
            <ArrowRight className="ml-1.5 size-4" />
          </Button>
          {settings.phone && (
            <Button
              render={
                <Link href={`tel:${settings.phone.replace(/\s/g, "")}`} />
              }
              nativeButton={false}
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
            >
              <Phone className="mr-1.5 size-4" />
              Call {settings.phone}
            </Button>
          )}
        </div>
      </section>
    </div>
  );
}
