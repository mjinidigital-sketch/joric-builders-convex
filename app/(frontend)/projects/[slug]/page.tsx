import { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { fetchQuery } from "convex/nextjs";
import { api } from "@/convex/_generated/api";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectStats } from "@/components/projects/project-stats";
import { ProjectOverview } from "@/components/projects/project-overview";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { ProjectFaq } from "@/components/projects/project-faq";
import { ProjectRelated } from "@/components/projects/project-related";
import { ProjectCtaBanner } from "@/components/projects/project-cta-banner";
import { ProjectData } from "@/components/projects/project-types";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const instant = false;

const SITE_URL = "https://joricbuilders.co.ke";
const SITE_NAME = "Joric Builders";

async function getProject(slug: string): Promise<ProjectData | null> {
  await connection();
  try {
    const liveProject = await fetchQuery(api.projects.getBySlug, { slug });
    if (liveProject) {
      return liveProject as unknown as ProjectData;
    }
  } catch (err) {
    console.warn(
      `[Projects] Could not fetch live project for "${slug}":`,
      err
    );
  }
  return null;
}

async function getRelatedProjects(
  slug: string,
  categoryId?: string
): Promise<ProjectData[]> {
  await connection();
  try {
    const liveRelated = await fetchQuery(api.projects.getRelated, {
      slug,
      categoryId: categoryId as never,
      limit: 3,
    });
    if (liveRelated && liveRelated.length > 0) {
      return liveRelated as unknown as ProjectData[];
    }
  } catch (err) {
    console.warn("[Projects] Could not fetch live related projects:", err);
  }
  return [];
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    return {
      title: "Project Not Found | Joric Builders",
      description: "The requested construction project could not be found.",
    };
  }

  const title = project.metaTitle || `${project.title} | ${SITE_NAME}`;
  const description = project.metaDescription || project.summary;
  const pageUrl =
    project.canonicalUrl || `${SITE_URL}/projects/${slug}`;
  const ogImage =
    project.ogImage ||
    project.metaImage ||
    project.coverImage ||
    project.heroMediaUrl ||
    `${SITE_URL}/images/og-default.jpg`;
  const imageAlt = project.metaImageAlt || project.title;
  const keywords =
    project.keywords && project.keywords.length > 0
      ? project.keywords
      : [
          project.title,
          "Joric Builders",
          "construction projects Kenya",
          "building contractor Nairobi",
          project.location || "Nairobi",
          "NCA certified contractor",
        ];

  return {
    title,
    description,
    keywords,
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    alternates: {
      canonical: pageUrl,
    },
    robots: {
      index: !project.noIndex,
      follow: !project.noFollow,
      googleBot: {
        index: !project.noIndex,
        follow: !project.noFollow,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title: project.ogTitle || title,
      description: project.ogDescription || description,
      url: pageUrl,
      siteName: SITE_NAME,
      locale: "en_KE",
      type: (project.ogType as "website" | "article") || "article",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card:
        (project.twitterCard as "summary" | "summary_large_image") ||
        "summary_large_image",
      title: project.twitterTitle || title,
      description: project.twitterDescription || description,
      images: [project.twitterImage || ogImage],
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  await connection();
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    notFound();
  }

  const related = await getRelatedProjects(slug, project.categoryId);

  const stripHtml = (html: string) =>
    html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

  const areas =
    project.areaServed && project.areaServed.length > 0
      ? project.areaServed
      : [project.location, "Nairobi", "Kenya"].filter(
          (a): a is string => Boolean(a)
        );

  // Fallback JSON-LD when no generated structured data is stored
  const fallbackJsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: project.title,
      description: project.summary,
      url: `${SITE_URL}/projects/${project.slug}`,
      image: project.coverImage || project.heroMediaUrl,
      keywords: (project.keywords || []).join(", "),
      creator: {
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
      },
      contentLocation: areas.map((name) => ({
        "@type": "Place",
        name,
      })),
      areaServed: areas.map((name) => ({
        "@type": "Place",
        name,
      })),
      ...(project.projectValue
        ? {
            offers: {
              "@type": "Offer",
              price: project.projectValue,
              priceCurrency: project.currency || "KES",
            },
          }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Projects",
          item: `${SITE_URL}/projects`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: project.title,
          item: `${SITE_URL}/projects/${project.slug}`,
        },
      ],
    },
    ...(project.faqs && project.faqs.length > 0
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: project.faqs.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: stripHtml(f.answer),
              },
            })),
          },
        ]
      : []),
  ];

  return (
    <article className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: project.structuredDataJson
            ? project.structuredDataJson
            : JSON.stringify(fallbackJsonLd),
        }}
      />

      {/* 1. Project Hero */}
      <ProjectHero project={project} />

      {/* 2. Key Metrics & Facts */}
      <ProjectStats project={project} />

      {/* 3. Case Study, Facts & Resources */}
      <ProjectOverview project={project} />

      {/* 4. Project Gallery */}
      <ProjectGallery
        gallery={project.gallery}
        projectTitle={project.title}
      />

      {/* 5. FAQ */}
      <ProjectFaq faqs={project.faqs} projectTitle={project.title} />

      {/* 6. Related Projects */}
      <ProjectRelated
        relatedProjects={related}
        currentSlug={project.slug}
      />

      {/* 7. Bottom CTA */}
      <ProjectCtaBanner project={project} />
    </article>
  );
}
