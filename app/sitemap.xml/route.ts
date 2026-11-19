import { NextResponse } from "next/server";
import { connection } from "next/server";
import { fetchQuery } from "convex/nextjs";
import { api } from "@/convex/_generated/api";

const SITE_URL = "https://joricbuilders.co.ke";

async function getAllContentSlugs() {
  try {
    await connection();

    const [services, projects, articles, findSlugs] = await Promise.all([
      fetchQuery(api.services.listPublished, { limit: 1000 }),
      fetchQuery(api.projects.listPublished, { limit: 1000 }),
      fetchQuery(api.articles.listPublished, { limit: 1000 }),
      fetchQuery(api.search.sitemapFindUrls),
    ]);

    return {
      services: (services as { slug: string }[]).map((s) => s.slug),
      projects: (projects as { slug: string }[]).map((p) => p.slug),
      articles: (articles as { slug: string }[]).map((a) => a.slug),
      findSlugs: findSlugs as string[],
    };
  } catch {
    return {
      services: [],
      projects: [],
      articles: [],
      findSlugs: [],
    };
  }
}

export async function GET() {
  const slugs = await getAllContentSlugs();

  const urls = [
    `${SITE_URL}/`,
    `${SITE_URL}/services`,
    `${SITE_URL}/projects`,
    `${SITE_URL}/articles`,
    `${SITE_URL}/about`,
    `${SITE_URL}/contact`,
    ...slugs.services.map((s) => `${SITE_URL}/services/${s}`),
    ...slugs.projects.map((p) => `${SITE_URL}/projects/${p}`),
    ...slugs.articles.map((a) => `${SITE_URL}/articles/${a}`),
    // Programmatic SEO pages — only slugs with >= 2 DB matches (pre-filtered)
    ...slugs.findSlugs.map((slug) => `${SITE_URL}/find/${slug}`),
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url>
    <loc>${url}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`).join("\n")}
</urlset>`;

  return new NextResponse(sitemap, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
