// convex/search.ts
import { query } from "./_generated/server";
import { v } from "convex/values";
import type { Doc } from "./_generated/dataModel";

function stripHtml(html: string) {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
}

export const searchAll = query({
  args: {
    query: v.string(),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const q = args.query.toLowerCase().trim();
    const limit = args.limit ?? 60;

    if (!q) {
      return { services: [], projects: [], articles: [] };
    }

    const tokens = q.split(/\s+/).filter(Boolean);

    // Fetch all records from services, projects, articles, categories, and tags
    const [allServices, allProjects, allArticles, allCategories, allTags] = await Promise.all([
      ctx.db.query("services").collect(),
      ctx.db.query("projects").collect(),
      ctx.db.query("articles").collect(),
      ctx.db.query("categories").collect(),
      ctx.db.query("tags").collect(),
    ]);

    const categoryMap = new Map(allCategories.map((c) => [c._id, c]));
    const tagMap = new Map(allTags.map((t) => [t._id, t]));

    // Matcher & scorer function
    const evaluateItem = (item: {
      status?: string;
      title?: string;
      slug?: string;
      summary?: string;
      description?: string;
      excerpt?: string;
      keywords?: string[];
      categoryId?: Doc<"categories">["_id"];
      tagIds?: Doc<"tags">["_id"][];
      heroTitle?: string;
      heroSubtitle?: string;
      heroDescription?: string;
      metaTitle?: string;
      metaDescription?: string;
      clientName?: string;
      areaServed?: string[];
      faqs?: { question: string; answer: string }[];
      features?: { title: string; description?: string }[];
    }) => {
      // Exclude archived items
      if (item.status && item.status === "archived") return 0;

      const titleLower = (item.title || "").toLowerCase();
      const slugLower = (item.slug || "").toLowerCase();
      const summaryLower = (item.summary || "").toLowerCase();
      const excerptLower = (item.excerpt || "").toLowerCase();
      const descLower = (item.description || "").toLowerCase();
      const descPlainText = stripHtml(item.description || "").toLowerCase();
      const keywordsLower = (item.keywords || []).map((k) => k.toLowerCase());
      const clientLower = (item.clientName || "").toLowerCase();
      const areaLower = (item.areaServed || []).map((a) => a.toLowerCase()).join(" ");

      // Resolve category info
      const cat = item.categoryId ? categoryMap.get(item.categoryId) : undefined;
      const catNameLower = (cat?.name || "").toLowerCase();
      const catSlugLower = (cat?.slug || "").toLowerCase();
      const catDescLower = (cat?.description || "").toLowerCase();

      // Resolve tag info
      const itemTags = (item.tagIds || []).map((id) => tagMap.get(id)).filter(Boolean);
      const tagNamesLower = itemTags.map((t) => t!.name.toLowerCase());
      const tagSlugsLower = itemTags.map((t) => t!.slug.toLowerCase());

      // Resolve FAQs & Features
      const faqsLower = (item.faqs || [])
        .map((f) => `${f.question} ${f.answer}`)
        .join(" ")
        .toLowerCase();
      const featuresLower = (item.features || [])
        .map((f) => `${f.title} ${f.description || ""}`)
        .join(" ")
        .toLowerCase();

      // Combine all fields into one comprehensive searchable corpus
      const allText = [
        titleLower,
        slugLower,
        summaryLower,
        excerptLower,
        descLower,
        descPlainText,
        ...keywordsLower,
        catNameLower,
        catSlugLower,
        catDescLower,
        ...tagNamesLower,
        ...tagSlugsLower,
        faqsLower,
        featuresLower,
        clientLower,
        areaLower,
        (item.heroTitle || "").toLowerCase(),
        (item.heroSubtitle || "").toLowerCase(),
        (item.heroDescription || "").toLowerCase(),
        (item.metaTitle || "").toLowerCase(),
        (item.metaDescription || "").toLowerCase(),
      ].join(" ");

      let score = 0;

      // Exact phrase match
      if (allText.includes(q)) {
        score += 25;
      } else if (tokens.length > 1 && tokens.every((t) => allText.includes(t))) {
        score += 15;
      } else if (tokens.some((t) => allText.includes(t))) {
        score += 4;
      } else {
        return 0; // No match found in any field
      }

      // Relevance boosts
      if (titleLower.includes(q)) score += 70;
      if (slugLower.includes(q)) score += 50;
      if (keywordsLower.some((k) => k.includes(q))) score += 40;
      if (tagNamesLower.some((t) => t.includes(q)) || tagSlugsLower.some((t) => t.includes(q))) score += 40;
      if (catNameLower.includes(q) || catSlugLower.includes(q)) score += 35;
      if (summaryLower.includes(q) || excerptLower.includes(q)) score += 25;
      if (descPlainText.includes(q)) score += 15;

      return score;
    };

    // Filter, score, and rank services
    const matchedServices = allServices
      .map((s) => ({ doc: s, score: evaluateItem(s) }))
      .filter((s) => s.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map(({ doc: s }) => {
        const cat = s.categoryId ? categoryMap.get(s.categoryId) : undefined;
        const itemTags = (s.tagIds || []).map((id) => tagMap.get(id)).filter(Boolean);
        const tagNames = itemTags.map((t) => t!.name);
        const combinedKeywords = Array.from(new Set([...(s.keywords || []), ...tagNames]));

        return {
          _id: s._id,
          type: "service" as const,
          title: s.title,
          slug: s.slug,
          summary: s.summary,
          excerpt: s.excerpt,
          keywords: combinedKeywords,
          categoryId: s.categoryId,
          categoryName: cat?.name,
          categorySlug: cat?.slug,
          isFeatured: s.isFeatured,
          heroImage: s.heroMediaUrl || s.coverImage || s.metaImage || "",
          heroMediaType: s.heroMediaType,
        };
      });

    // Filter, score, and rank projects
    const matchedProjects = allProjects
      .map((p) => ({ doc: p, score: evaluateItem(p) }))
      .filter((p) => p.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map(({ doc: p }) => {
        const cat = p.categoryId ? categoryMap.get(p.categoryId) : undefined;
        const itemTags = (p.tagIds || []).map((id) => tagMap.get(id)).filter(Boolean);
        const tagNames = itemTags.map((t) => t!.name);
        const combinedKeywords = Array.from(new Set([...(p.keywords || []), ...tagNames]));

        return {
          _id: p._id,
          type: "project" as const,
          title: p.title,
          slug: p.slug,
          summary: p.summary,
          excerpt: p.excerpt,
          keywords: combinedKeywords,
          categoryId: p.categoryId,
          categoryName: cat?.name,
          categorySlug: cat?.slug,
          isFeatured: p.isFeatured,
          heroImage: p.heroMediaUrl || p.coverImage || p.metaImage || "",
          heroMediaType: p.heroMediaType,
          areaServed: p.areaServed?.join(", "),
        };
      });

    // Filter, score, and rank articles
    const matchedArticles = allArticles
      .map((a) => ({ doc: a, score: evaluateItem(a) }))
      .filter((a) => a.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map(({ doc: a }) => {
        const cat = a.categoryId ? categoryMap.get(a.categoryId) : undefined;
        const itemTags = (a.tagIds || []).map((id) => tagMap.get(id)).filter(Boolean);
        const tagNames = itemTags.map((t) => t!.name);
        const combinedKeywords = Array.from(new Set([...(a.keywords || []), ...tagNames]));

        return {
          _id: a._id,
          type: "article" as const,
          title: a.title,
          slug: a.slug,
          summary: a.summary,
          excerpt: a.excerpt,
          keywords: combinedKeywords,
          categoryId: a.categoryId,
          categoryName: cat?.name,
          categorySlug: cat?.slug,
          isFeatured: a.isFeatured,
          heroImage: a.heroMediaUrl || a.coverImage || a.metaImage || "",
          heroMediaType: a.heroMediaType,
          publishedAt: a.publishedAt,
          authorId: a.authorId,
          readingTime: a.readingTime,
        };
      });

    return {
      services: matchedServices,
      projects: matchedProjects,
      articles: matchedArticles,
    };
  },
});

export const searchByKeyword = query({
  args: {
    keyword: v.string(),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const k = args.keyword.toLowerCase().trim();
    const limit = args.limit ?? 50;

    if (!k) {
      return { services: [], projects: [], articles: [] };
    }

    const [services, projects, articles, allCategories, allTags] = await Promise.all([
      ctx.db.query("services").collect(),
      ctx.db.query("projects").collect(),
      ctx.db.query("articles").collect(),
      ctx.db.query("categories").collect(),
      ctx.db.query("tags").collect(),
    ]);

    const categoryMap = new Map(allCategories.map((c) => [c._id, c.name]));
    const tagMap = new Map(allTags.map((t) => [t._id, t.name.toLowerCase()]));

    const filterItem = (item: {
      status?: string;
      title?: string;
      keywords?: string[];
      tagIds?: Doc<"tags">["_id"][];
    }) => {
      if (item.status && item.status === "archived") return false;
      const kwMatch = (item.keywords || []).some((kw) => kw.toLowerCase().includes(k));
      const titleMatch = (item.title || "").toLowerCase().includes(k);
      const tagMatch = (item.tagIds || []).some((id) => (tagMap.get(id) || "").includes(k));
      return kwMatch || titleMatch || tagMatch;
    };

    return {
      services: services.filter(filterItem).slice(0, limit).map((s) => ({
        _id: s._id,
        type: "service" as const,
        title: s.title,
        slug: s.slug,
        summary: s.summary,
        excerpt: s.excerpt,
        keywords: s.keywords,
        categoryId: s.categoryId,
        categoryName: s.categoryId ? categoryMap.get(s.categoryId) : undefined,
        isFeatured: s.isFeatured,
        heroImage: s.heroMediaUrl || s.coverImage || s.metaImage || "",
        heroMediaType: s.heroMediaType,
      })),
      projects: projects.filter(filterItem).slice(0, limit).map((p) => ({
        _id: p._id,
        type: "project" as const,
        title: p.title,
        slug: p.slug,
        summary: p.summary,
        excerpt: p.excerpt,
        keywords: p.keywords,
        categoryId: p.categoryId,
        categoryName: p.categoryId ? categoryMap.get(p.categoryId) : undefined,
        isFeatured: p.isFeatured,
        heroImage: p.heroMediaUrl || p.coverImage || p.metaImage || "",
        heroMediaType: p.heroMediaType,
        areaServed: p.areaServed?.join(", "),
      })),
      articles: articles.filter(filterItem).slice(0, limit).map((a) => ({
        _id: a._id,
        type: "article" as const,
        title: a.title,
        slug: a.slug,
        summary: a.summary,
        excerpt: a.excerpt,
        keywords: a.keywords,
        categoryId: a.categoryId,
        categoryName: a.categoryId ? categoryMap.get(a.categoryId) : undefined,
        isFeatured: a.isFeatured,
        heroImage: a.heroMediaUrl || a.coverImage || a.metaImage || "",
        heroMediaType: a.heroMediaType,
        publishedAt: a.publishedAt,
        authorId: a.authorId,
        readingTime: a.readingTime,
      })),
    };
  },
});

export const getAllKeywords = query({
  args: {},
  handler: async (ctx) => {
    const keywords = new Set<string>();

    const [services, projects, articles, tags] = await Promise.all([
      ctx.db.query("services").collect(),
      ctx.db.query("projects").collect(),
      ctx.db.query("articles").collect(),
      ctx.db.query("tags").collect(),
    ]);

    services.forEach((s) => {
      (s.keywords || []).forEach((k) => keywords.add(k.toLowerCase()));
    });
    projects.forEach((p) => {
      (p.keywords || []).forEach((k) => keywords.add(k.toLowerCase()));
    });
    articles.forEach((a) => {
      (a.keywords || []).forEach((k) => keywords.add(k.toLowerCase()));
    });
    tags.forEach((t) => {
      keywords.add(t.name.toLowerCase());
    });

    return Array.from(keywords).sort();
  },
});

export const getAllServiceSlugs = query({
  args: {},
  handler: async (ctx) => {
    const services = await ctx.db
      .query("services")
      .withIndex("by_status", (iq) => iq.eq("status", "published"))
      .collect();
    return services.map((s) => s.slug);
  },
});
