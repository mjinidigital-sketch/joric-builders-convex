import { NextResponse } from "next/server";
import { connection } from "next/server";
import { fetchQuery } from "convex/nextjs";
import { api } from "@/convex/_generated/api";

const SITE_URL = "https://joricbuilders.co.ke";

async function getAllContentSlugs() {
  try {
    await connection();

    const [services, projects, articles, keywords] = await Promise.all([
      fetchQuery(api.services.listPublished, { limit: 1000 }),
      fetchQuery(api.projects.listPublished, { limit: 1000 }),
      fetchQuery(api.articles.listPublished, { limit: 1000 }),
      fetchQuery(api.search.getAllKeywords),
    ]);

    return {
      services: (services as any[]).map((s) => s.slug),
      projects: (projects as any[]).map((p) => p.slug),
      articles: (articles as any[]).map((a) => a.slug),
      keywords: keywords as string[],
    };
  } catch {
    return {
      services: [],
      projects: [],
      articles: [],
      keywords: [],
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
    ...slugs.keywords
      .filter((kw) => kw.length > 2 && kw.length < 50)
      .map((kw) => `${SITE_URL}/search/${encodeURIComponent(kw)}`),
    ...slugs.services.map((s) => `${SITE_URL}/search/${encodeURIComponent(s)}`),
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
