// convex/seed.ts
// Idempotent seed for Joric Builders services + service categories.
// Run: npx convex run seed:run
import { internalMutation } from "./_generated/server";
import { SEED_CATEGORIES, SEED_SERVICES } from "./seedServicesData";
import {
  SEED_PROJECT_CATEGORIES,
  SEED_PROJECTS,
  buildProjectJsonLd,
} from "./seedProjectsData";
import {
  SEED_ARTICLE_CATEGORIES,
  SEED_ARTICLES,
  SEED_ARTICLE_COMMENTS,
  buildArticleJsonLd,
} from "./seedArticlesData";

export const run = internalMutation({
  args: {},
  handler: async (ctx) => {
    // 1) Upsert categories (type: "service")
    const categoryIds: Record<string, string> = {};
    for (const cat of SEED_CATEGORIES) {
      const existing = await ctx.db
        .query("categories")
        .withIndex("by_slug", (q) => q.eq("slug", cat.slug))
        .unique();
      if (existing) {
        await ctx.db.patch(existing._id, {
          name: cat.name,
          description: cat.description,
          type: "service",
          sortOrder: cat.sortOrder,
          isActive: true,
        });
        categoryIds[cat.slug] = existing._id;
      } else {
        const id = await ctx.db.insert("categories", {
          name: cat.name,
          slug: cat.slug,
          description: cat.description,
          type: "service",
          sortOrder: cat.sortOrder,
          isActive: true,
        });
        categoryIds[cat.slug] = id;
      }
    }

    // 2) Upsert services by slug
    let created = 0;
    let updated = 0;
    const now = Date.now();

    for (const s of SEED_SERVICES) {
      const doc = {
        title: s.title,
        slug: s.slug,
        summary: s.summary,
        description: s.description,
        excerpt: s.excerpt,
        categoryId: categoryIds[s.categorySlug] as never,
        status: "published" as const,
        isFeatured: s.isFeatured ?? false,
        sortOrder: s.sortOrder,
        publishedAt: now,
        coverImage: s.coverImage,
        coverImageAlt: s.coverImageAlt,

        heroTitle: s.heroTitle,
        heroSubtitle: s.heroSubtitle,
        heroDescription: s.heroDescription,
        heroMediaType: "image" as const,
        heroMediaUrl: s.heroMediaUrl,
        heroMediaAlt: s.heroMediaAlt,
        heroCta: s.heroCta,
        heroCtaUrl: s.heroCtaUrl,
        heroCtaSecondary: s.heroCtaSecondary,
        heroCtaSecondaryUrl: s.heroCtaSecondaryUrl,

        gallery: s.gallery,
        faqs: s.faqs,
        usefulLinks: s.usefulLinks,
        features: s.features,

        pricingNote: s.pricingNote,
        startingPrice: s.startingPrice,
        currency: s.currency,

        ctaText: s.ctaText,
        ctaUrl: s.ctaUrl,

        metaTitle: s.metaTitle,
        metaDescription: s.metaDescription,
        ogTitle: s.ogTitle,
        ogDescription: s.ogDescription,
        twitterCard: s.twitterCard,
        twitterTitle: s.twitterTitle,
        twitterDescription: s.twitterDescription,
        structuredDataJson: s.structuredDataJson,
        noIndex: false,
        noFollow: false,
      };

      const existing = await ctx.db
        .query("services")
        .withIndex("by_slug", (q) => q.eq("slug", s.slug))
        .unique();

      if (existing) {
        const { publishedAt: _p, ...patch } = doc;
        await ctx.db.patch(existing._id, patch);
        updated++;
      } else {
        await ctx.db.insert("services", { ...doc, publishedAt: now });
        created++;
      }
    }

    return { created, updated, categories: Object.keys(categoryIds).length };
  },
});

// Idempotent seed for Joric Builders projects + project categories.
// Run: npx convex run seed:runProjects
export const runProjects = internalMutation({
  args: {},
  handler: async (ctx) => {
    // 1) Upsert project categories (type: "project")
    const categoryIds: Record<string, string> = {};
    for (const cat of SEED_PROJECT_CATEGORIES) {
      const existing = await ctx.db
        .query("categories")
        .withIndex("by_slug", (q) => q.eq("slug", cat.slug))
        .unique();
      if (existing) {
        await ctx.db.patch(existing._id, {
          name: cat.name,
          description: cat.description,
          type: "project",
          sortOrder: cat.sortOrder,
          isActive: true,
        });
        categoryIds[cat.slug] = existing._id;
      } else {
        const id = await ctx.db.insert("categories", {
          name: cat.name,
          slug: cat.slug,
          description: cat.description,
          type: "project",
          sortOrder: cat.sortOrder,
          isActive: true,
        });
        categoryIds[cat.slug] = id;
      }
    }

    // 2) Upsert projects by slug
    let created = 0;
    let updated = 0;
    const now = Date.now();
    const allMeta = SEED_PROJECTS.map((p) => ({
      title: p.title,
      slug: p.slug,
    }));

    for (const p of SEED_PROJECTS) {
      const doc = {
        title: p.title,
        slug: p.slug,
        summary: p.summary,
        description: p.description,
        excerpt: p.excerpt,
        clientName: p.clientName,
        categoryId: categoryIds[p.categorySlug] as never,
        status: "published" as const,
        projectStatus: p.projectStatus,
        isFeatured: p.isFeatured ?? false,
        sortOrder: p.sortOrder,
        publishedAt: now,
        projectDuration: p.projectDuration,
        projectValue: p.projectValue,
        currency: p.currency,

        location: p.location,
        areaServed: p.areasServed,

        coverImage: p.coverImage,
        coverImageAlt: p.coverImageAlt,

        heroTitle: p.heroTitle,
        heroSubtitle: p.heroSubtitle,
        heroDescription: p.heroDescription,
        heroMediaType: "image" as const,
        heroMediaUrl: p.heroMediaUrl,
        heroMediaAlt: p.heroMediaAlt,
        heroCta: p.heroCta,
        heroCtaUrl: p.heroCtaUrl,
        heroCtaSecondary: p.heroCtaSecondary,
        heroCtaSecondaryUrl: p.heroCtaSecondaryUrl,

        stats: p.stats,
        gallery: p.gallery,
        faqs: p.faqs,
        usefulLinks: p.usefulLinks,

        keywords: p.keywords,
        metaTitle: p.metaTitle,
        metaDescription: p.metaDescription,
        metaImage: p.coverImage,
        ogTitle: p.ogTitle,
        ogDescription: p.ogDescription,
        ogType: "article",
        twitterCard: p.twitterCard,
        twitterTitle: p.twitterTitle,
        twitterDescription: p.twitterDescription,
        twitterImage: p.coverImage,
        structuredDataJson: buildProjectJsonLd(p, allMeta),
        noIndex: false,
        noFollow: false,
      };

      const existing = await ctx.db
        .query("projects")
        .withIndex("by_slug", (q) => q.eq("slug", p.slug))
        .unique();

      if (existing) {
        const { publishedAt: _p, ...patch } = doc;
        await ctx.db.patch(existing._id, patch);
        updated++;
      } else {
        await ctx.db.insert("projects", { ...doc, publishedAt: now });
        created++;
      }
    }

    return {
      created,
      updated,
      categories: Object.keys(categoryIds).length,
      projects: SEED_PROJECTS.length,
    };
  },
});

// Idempotent seed for Joric Builders articles + comments.
// Run: npx convex run seed:runArticles
export const runArticles = internalMutation({
  args: {},
  handler: async (ctx) => {
    // 1) Upsert article categories (type: "article")
    const categoryIds: Record<string, string> = {};
    for (const cat of SEED_ARTICLE_CATEGORIES) {
      const existing = await ctx.db
        .query("categories")
        .withIndex("by_slug", (q) => q.eq("slug", cat.slug))
        .unique();
      if (existing) {
        await ctx.db.patch(existing._id, {
          name: cat.name,
          description: cat.description,
          type: "article",
          sortOrder: cat.sortOrder,
          isActive: true,
        });
        categoryIds[cat.slug] = existing._id;
      } else {
        const id = await ctx.db.insert("categories", {
          name: cat.name,
          slug: cat.slug,
          description: cat.description,
          type: "article",
          sortOrder: cat.sortOrder,
          isActive: true,
        });
        categoryIds[cat.slug] = id;
      }
    }

    // 2) Resolve related service IDs by slug
    const serviceIds: Record<string, string> = {};
    for (const a of SEED_ARTICLES) {
      if (!a.serviceSlug || serviceIds[a.serviceSlug]) continue;
      const svc = await ctx.db
        .query("services")
        .withIndex("by_slug", (q) => q.eq("slug", a.serviceSlug!))
        .unique();
      if (svc) serviceIds[a.serviceSlug] = svc._id;
    }

    // 3) Upsert articles by slug (stagger publishedAt for realistic ordering)
    const now = Date.now();
    const allMeta = SEED_ARTICLES.map((a) => ({ title: a.title, slug: a.slug }));
    const articleIds: Record<string, string> = {};
    let created = 0;
    let updated = 0;

    for (let i = 0; i < SEED_ARTICLES.length; i++) {
      const a = SEED_ARTICLES[i];
      const publishedAt = now - i * 2 * 24 * 60 * 60 * 1000;
      const catName =
        SEED_ARTICLE_CATEGORIES.find((c) => c.slug === a.categorySlug)?.name ??
        "Articles";

      const doc = {
        title: a.title,
        slug: a.slug,
        summary: a.summary,
        description: a.description,
        excerpt: a.excerpt,
        readingTime: a.readingTime,
        categoryId: categoryIds[a.categorySlug] as never,
        serviceIds: a.serviceSlug && serviceIds[a.serviceSlug]
          ? [serviceIds[a.serviceSlug] as never]
          : undefined,
        status: "published" as const,
        isFeatured: a.isFeatured ?? false,
        publishedAt,
        coverImage: a.coverImage,
        coverImageAlt: a.coverImageAlt,
        heroTitle: a.heroTitle,
        heroSubtitle: a.heroSubtitle,
        heroDescription: a.heroSubtitle,
        heroMediaType: "image" as const,
        heroMediaUrl: a.coverImage,
        heroMediaAlt: a.coverImageAlt,
        heroCta: "Explore Our Services",
        heroCtaUrl: "/services",
        gallery: a.gallery,
        usefulLinks: a.usefulLinks,
        authorName: a.authorName,
        metaTitle: a.seo.metaTitle,
        metaDescription: a.seo.metaDescription,
        metaImage: a.coverImage,
        metaImageAlt: a.coverImageAlt,
        keywords: a.seo.keywords,
        canonicalUrl: a.seo.canonicalUrl,
        ogTitle: a.seo.ogTitle,
        ogDescription: a.seo.ogDescription,
        ogImage: a.coverImage,
        ogType: "article",
        twitterCard: a.seo.twitterCard,
        twitterTitle: a.seo.twitterTitle,
        twitterDescription: a.seo.twitterDescription,
        twitterImage: a.coverImage,
        structuredDataJson: buildArticleJsonLd(a, catName, allMeta, publishedAt),
        noIndex: false,
        noFollow: false,
      };

      const existing = await ctx.db
        .query("articles")
        .withIndex("by_slug", (q) => q.eq("slug", a.slug))
        .unique();

      if (existing) {
        const { publishedAt: _p, ...patch } = doc;
        await ctx.db.patch(existing._id, patch);
        articleIds[a.slug] = existing._id;
        updated++;
      } else {
        const id = await ctx.db.insert("articles", doc);
        articleIds[a.slug] = id;
        created++;
      }
    }

    // 4) Seed comments idempotently (skip if same author+content exists)
    let commentsCreated = 0;
    for (const c of SEED_ARTICLE_COMMENTS) {
      const articleId = articleIds[c.articleSlug] as never;
      if (!articleId) continue;
      const existing = await ctx.db
        .query("articleComments")
        .withIndex("by_article", (q) => q.eq("articleId", articleId))
        .collect();
      const dup = existing.some(
        (e) => e.authorName === c.authorName && e.content === c.content
      );
      if (!dup) {
        await ctx.db.insert("articleComments", {
          articleId,
          authorName: c.authorName,
          authorEmail: c.authorEmail,
          content: c.content,
          status: "approved",
        });
        commentsCreated++;
      }
    }

    return {
      created,
      updated,
      commentsCreated,
      categories: Object.keys(categoryIds).length,
      articles: SEED_ARTICLES.length,
    };
  },
});
