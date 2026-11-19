// convex/search.ts
import { query } from "./_generated/server";
import type { QueryCtx } from "./_generated/server";
import { v } from "convex/values";
import type { Doc, Id } from "./_generated/dataModel";

function stripHtml(html: string) {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
}

// ── Query cleaning ─────────────────────────────────────────────
// Generic commercial modifiers that don't discriminate content.
// Removing them keeps programmatic pages from matching everything.
const STOPWORDS = new Set([
  "a", "an", "the", "and", "or", "for", "of", "in", "on", "to", "with",
  "by", "at", "from", "is", "are", "was", "were", "be", "been", "it",
  "its", "this", "that", "these", "those", "my", "your", "our", "we",
  "you", "me", "us", "hire", "hiring", "hired", "best", "top", "pro",
  "near", "new", "get", "got", "buy",
  "service", "services", "contractor", "contractors", "company",
  "companies", "firm", "firms", "ltd", "limited",
]);

function cleanQueryTokens(raw: string): { phrase: string; tokens: string[] } {
  const phrase = raw
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/[\s-]+/g, " ")
    .trim();

  const tokens = phrase
    .split(" ")
    .filter((t) => t.length >= 2 && !STOPWORDS.has(t));

  return { phrase, tokens };
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// ── Shared search corpus ───────────────────────────────────────

type CategoryMap = Map<Id<"categories">, Doc<"categories">>;
type TagMap = Map<Id<"tags">, Doc<"tags">>;

interface SearchableItem {
  status?: string;
  title?: string;
  slug?: string;
  summary?: string;
  description?: string;
  excerpt?: string;
  keywords?: string[];
  categoryId?: Id<"categories">;
  tagIds?: Id<"tags">[];
  heroTitle?: string;
  heroSubtitle?: string;
  heroDescription?: string;
  metaTitle?: string;
  metaDescription?: string;
  clientName?: string;
  areaServed?: string[];
  faqs?: { question: string; answer: string }[];
  features?: { title: string; description?: string }[];
}

interface PreparedItem<T extends SearchableItem> {
  doc: T;
  score(q: string, tokens: string[], strict?: boolean): number;
}

async function collectSearchData(ctx: QueryCtx) {
  const [allServices, allProjects, allArticles, allCategories, allTags] =
    await Promise.all([
      ctx.db.query("services").collect(),
      ctx.db.query("projects").collect(),
      ctx.db.query("articles").collect(),
      ctx.db.query("categories").collect(),
      ctx.db.query("tags").collect(),
    ]);

  return {
    allServices,
    allProjects,
    allArticles,
    categoryMap: new Map(allCategories.map((c) => [c._id, c])) as CategoryMap,
    tagMap: new Map(allTags.map((t) => [t._id, t])) as TagMap,
  };
}

/**
 * Precomputes every searchable string for an item once, so the same
 * prepared item can be scored against many candidate queries cheaply
 * (used by the programmatic sitemap generator).
 */
function prepareItem<T extends SearchableItem>(
  item: T,
  categoryMap: CategoryMap,
  tagMap: TagMap
): PreparedItem<T> {
  const titleLower = (item.title || "").toLowerCase();
  const slugLower = (item.slug || "").toLowerCase();
  const summaryLower = (item.summary || "").toLowerCase();
  const excerptLower = (item.excerpt || "").toLowerCase();
  const descLower = (item.description || "").toLowerCase();
  const descPlainText = stripHtml(item.description || "").toLowerCase();
  const keywordsLower = (item.keywords || []).map((k) => k.toLowerCase());
  const clientLower = (item.clientName || "").toLowerCase();
  const areaLower = (item.areaServed || [])
    .map((a) => a.toLowerCase())
    .join(" ");

  const cat = item.categoryId ? categoryMap.get(item.categoryId) : undefined;
  const catNameLower = (cat?.name || "").toLowerCase();
  const catSlugLower = (cat?.slug || "").toLowerCase();
  const catDescLower = (cat?.description || "").toLowerCase();

  const itemTags = (item.tagIds || [])
    .map((id) => tagMap.get(id))
    .filter(Boolean);
  const tagNamesLower = itemTags.map((t) => t!.name.toLowerCase());
  const tagSlugsLower = itemTags.map((t) => t!.slug.toLowerCase());

  const faqsLower = (item.faqs || [])
    .map((f) => `${f.question} ${f.answer}`)
    .join(" ")
    .toLowerCase();
  const featuresLower = (item.features || [])
    .map((f) => `${f.title} ${f.description || ""}`)
    .join(" ")
    .toLowerCase();

  const text = [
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

  const score = (q: string, tokens: string[], strict = false): number => {
    // Only published (or legacy status-less) content is searchable/indexable
    if (item.status && item.status !== "published") return 0;

    const phraseHit = text.includes(q);
    const allHit =
      tokens.length === 1
        ? text.includes(tokens[0])
        : tokens.every((t) => text.includes(t));
    const someHit = tokens.some((t) => text.includes(t));

    // Strict mode (programmatic pages): every meaningful token must match
    if (strict ? !(phraseHit || allHit) : !(phraseHit || allHit || someHit)) {
      return 0;
    }

    let s = 0;

    if (phraseHit) {
      s += 25;
    } else if (allHit) {
      s += 15;
    } else {
      s += 4;
    }

    if (titleLower.includes(q)) s += 70;
    if (slugLower.includes(q)) s += 50;
    if (keywordsLower.some((k) => k.includes(q))) s += 40;
    if (
      tagNamesLower.some((t) => t.includes(q)) ||
      tagSlugsLower.some((t) => t.includes(q))
    )
      s += 40;
    if (catNameLower.includes(q) || catSlugLower.includes(q)) s += 35;
    if (summaryLower.includes(q) || excerptLower.includes(q)) s += 25;
    if (descPlainText.includes(q)) s += 15;

    return s;
  };

  return { doc: item, score };
}

async function loadPrepared(ctx: QueryCtx) {
  const { allServices, allProjects, allArticles, categoryMap, tagMap } =
    await collectSearchData(ctx);

  return {
    services: allServices.map((s) => prepareItem(s, categoryMap, tagMap)),
    projects: allProjects.map((p) => prepareItem(p, categoryMap, tagMap)),
    articles: allArticles.map((a) => prepareItem(a, categoryMap, tagMap)),
    allServices,
    allProjects,
    allArticles,
    categoryMap,
    tagMap,
  };
}

// ── Result mappers (shared shape consumed by the frontend) ─────

function mapService(
  s: Doc<"services">,
  categoryMap: CategoryMap,
  tagMap: TagMap
) {
  const cat = s.categoryId ? categoryMap.get(s.categoryId) : undefined;
  const itemTags = (s.tagIds || [])
    .map((id) => tagMap.get(id))
    .filter(Boolean);
  const tagNames = itemTags.map((t) => t!.name);
  const combinedKeywords = Array.from(
    new Set([...(s.keywords || []), ...tagNames])
  );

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
}

function mapProject(
  p: Doc<"projects">,
  categoryMap: CategoryMap,
  tagMap: TagMap
) {
  const cat = p.categoryId ? categoryMap.get(p.categoryId) : undefined;
  const itemTags = (p.tagIds || [])
    .map((id) => tagMap.get(id))
    .filter(Boolean);
  const tagNames = itemTags.map((t) => t!.name);
  const combinedKeywords = Array.from(
    new Set([...(p.keywords || []), ...tagNames])
  );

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
    location: p.location,
  };
}

function mapArticle(
  a: Doc<"articles">,
  categoryMap: CategoryMap,
  tagMap: TagMap
) {
  const cat = a.categoryId ? categoryMap.get(a.categoryId) : undefined;
  const itemTags = (a.tagIds || [])
    .map((id) => tagMap.get(id))
    .filter(Boolean);
  const tagNames = itemTags.map((t) => t!.name);
  const combinedKeywords = Array.from(
    new Set([...(a.keywords || []), ...tagNames])
  );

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
}

async function runContentSearch(
  ctx: QueryCtx,
  rawQuery: string,
  limit: number,
  strict = false
) {
  const { phrase, tokens } = cleanQueryTokens(rawQuery);
  const q = tokens.length > 0 ? tokens.join(" ") : phrase;

  if (!q || tokens.length === 0) {
    return {
      services: [] as Doc<"services">[],
      projects: [] as Doc<"projects">[],
      articles: [] as Doc<"articles">[],
      categoryMap: new Map() as CategoryMap,
      tagMap: new Map() as TagMap,
    };
  }

  const prepared = await loadPrepared(ctx);

  const rank = <T extends SearchableItem>(items: PreparedItem<T>[]) =>
    items
      .map((p) => ({ p, score: p.score(q, tokens, strict) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((x) => x.p.doc);

  return {
    services: rank(prepared.services),
    projects: rank(prepared.projects),
    articles: rank(prepared.articles),
    categoryMap: prepared.categoryMap,
    tagMap: prepared.tagMap,
  };
}

// ── Public queries ─────────────────────────────────────────────

export const searchAll = query({
  args: {
    query: v.string(),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const limit = args.limit ?? 60;
    const { services, projects, articles, categoryMap, tagMap } =
      await runContentSearch(ctx, args.query, limit);

    return {
      services: services.map((s) => mapService(s, categoryMap, tagMap)),
      projects: projects.map((p) => mapProject(p, categoryMap, tagMap)),
      articles: articles.map((a) => mapArticle(a, categoryMap, tagMap)),
    };
  },
});

const DEFAULT_SETTINGS = {
  siteName: "Joric Builders",
  siteTagline: "Engineered Excellence in Construction & Architectural Design",
  siteDescription:
    "Premier commercial and residential construction, architectural designs, and project consultancy.",
  phone: "+254 700 000 000",
  whatsapp: undefined as string | undefined,
  email: "info@joricbuilders.com",
  address: "Joric Tower, Suite 400, Construction Way, Nairobi, Kenya",
  licenseNumber: "NCA-CLASS-1-BUILDING",
  businessRegistration: "CPR/2020/98765",
  defaultMetaImage: undefined as string | undefined,
  defaultMetaTitle: undefined as string | undefined,
  defaultMetaDescription: undefined as string | undefined,
};

async function getSiteSettings(ctx: QueryCtx) {
  const doc = await ctx.db
    .query("siteSettings")
    .withIndex("by_key", (q) => q.eq("key", "global"))
    .first();

  if (!doc) return DEFAULT_SETTINGS;

  return {
    siteName: doc.siteName ?? DEFAULT_SETTINGS.siteName,
    siteTagline: doc.siteTagline ?? DEFAULT_SETTINGS.siteTagline,
    siteDescription: doc.siteDescription ?? DEFAULT_SETTINGS.siteDescription,
    phone: doc.phone ?? DEFAULT_SETTINGS.phone,
    whatsapp: doc.whatsapp,
    email: doc.email ?? DEFAULT_SETTINGS.email,
    address: doc.address ?? DEFAULT_SETTINGS.address,
    licenseNumber: doc.licenseNumber ?? DEFAULT_SETTINGS.licenseNumber,
    businessRegistration:
      doc.businessRegistration ?? DEFAULT_SETTINGS.businessRegistration,
    defaultMetaImage: doc.defaultMetaImage,
    defaultMetaTitle: doc.defaultMetaTitle,
    defaultMetaDescription: doc.defaultMetaDescription,
  };
}

/**
 * Aggregated, SEO-ready payload for programmatic /find/[slug] pages.
 * Returns ranked results across services, projects and articles plus
 * site settings and a priority-ordered featured image.
 */
export const findPage = query({
  args: {
    query: v.string(),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const limit = args.limit ?? 9;
    const { phrase, tokens } = cleanQueryTokens(args.query);

    const empty = {
      query: args.query.trim(),
      matchQuery: "",
      services: [],
      projects: [],
      articles: [],
      totalCount: 0,
      featuredImage: null as string | null,
      settings: await getSiteSettings(ctx),
    };

    if (tokens.length === 0) return empty;

    const matchQuery = tokens.join(" ");
    const { services, projects, articles, categoryMap, tagMap } =
      await runContentSearch(ctx, args.query, limit, true);
    const settings = await getSiteSettings(ctx);

    const mappedServices = services.map((s) => mapService(s, categoryMap, tagMap));
    const mappedProjects = projects.map((p) => mapProject(p, categoryMap, tagMap));
    const mappedArticles = articles.map((a) => mapArticle(a, categoryMap, tagMap));

    const totalCount =
      mappedServices.length + mappedProjects.length + mappedArticles.length;

    // Meta image priority: projects[0] -> services[0] -> posts[0] -> settings fallback
    const featuredImage =
      mappedProjects[0]?.heroImage ||
      mappedServices[0]?.heroImage ||
      mappedArticles[0]?.heroImage ||
      settings.defaultMetaImage ||
      null;

    return {
      query: args.query.trim(),
      matchQuery,
      phrase,
      services: mappedServices,
      projects: mappedProjects,
      articles: mappedArticles,
      totalCount,
      featuredImage,
      settings,
    };
  },
});

/**
 * Sitemap helper: given seed keywords + modifier templates, returns only
 * the /find slugs that have at least `minMatches` combined results.
 */
export const sitemapFindUrls = query({
  args: {},
  handler: async (ctx) => {
    const prepared = await loadPrepared(ctx);
    const settings = await getSiteSettings(ctx);

    // ── Seed terms: keywords + tag names from all three tables ──
    const seedTerms = new Set<string>();
    const addTerm = (raw?: string) => {
      if (!raw) return;
      const s = slugify(raw);
      if (s.length >= 3 && s.length <= 45) seedTerms.add(s);
    };

    for (const s of prepared.allServices) {
      (s.keywords || []).forEach(addTerm);
      addTerm(s.title);
    }
    for (const p of prepared.allProjects) {
      (p.keywords || []).forEach(addTerm);
      addTerm(p.title);
    }
    for (const a of prepared.allArticles) {
      (a.keywords || []).forEach(addTerm);
      addTerm(a.title);
    }
    for (const t of prepared.tagMap.values()) {
      addTerm(t.name);
    }

    // ── Locations: project areaServed + settings address ──
    const cities = new Set<string>();
    const addCity = (raw?: string) => {
      if (!raw) return;
      const first = raw.split(",")[0].trim();
      const s = slugify(first);
      if (s && s !== "kenya" && s.length <= 30) cities.add(s);
    };
    for (const p of prepared.allProjects) {
      (p.areaServed || []).forEach(addCity);
      addCity(p.location);
    }
    addCity(settings.address);
    const cityList = Array.from(cities).slice(0, 6);

    // ── Build candidate slugs from templates ──
    const candidates = new Set<string>();
    const MAX_SEEDS = 120;
    const seeds = Array.from(seedTerms).sort().slice(0, MAX_SEEDS);

    for (const kw of seeds) {
      candidates.add(kw);
      const hasContractor = kw.includes("contractor");

      if (!hasContractor) {
        candidates.add(`hire-a-${kw}-contractor`);
        candidates.add(`${kw}-contractor`);
        for (const city of cityList) {
          candidates.add(`${kw}-contractor-${city}`);
        }
      }
      candidates.add(`${kw}-services`);
      candidates.add(`${kw}-company`);
    }

    // ── Keep only candidates with >= 2 combined matches ──
    const groups = [prepared.services, prepared.projects, prepared.articles];
    const valid: string[] = [];

    for (const slug of candidates) {
      const { tokens } = cleanQueryTokens(slug.replace(/-/g, " "));
      if (tokens.length === 0) continue;
      const q = tokens.join(" ");

      let count = 0;
      let done = false;
      for (const group of groups) {
        for (const item of group) {
          if (item.score(q, tokens, true) > 0) {
            count++;
            if (count >= 2) {
              done = true;
              break;
            }
          }
        }
        if (done) break;
      }

      if (count >= 2) valid.push(slug);
    }

    return valid.sort();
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

    const { services, projects, articles, categoryMap, tagMap } =
      await runContentSearch(ctx, k, limit);

    const filterItem = (item: {
      status?: string;
      title?: string;
      keywords?: string[];
      tagIds?: Id<"tags">[];
    }) => {
      if (item.status && item.status !== "published") return false;
      const kwMatch = (item.keywords || []).some((kw) =>
        kw.toLowerCase().includes(k)
      );
      const titleMatch = (item.title || "").toLowerCase().includes(k);
      const tagMatch = (item.tagIds || []).some(
        (id) => (tagMap.get(id)?.name || "").toLowerCase().includes(k)
      );
      return kwMatch || titleMatch || tagMatch;
    };

    return {
      services: services
        .filter((s) => filterItem(s))
        .slice(0, limit)
        .map((s) => mapService(s, categoryMap, tagMap)),
      projects: projects
        .filter((p) => filterItem(p))
        .slice(0, limit)
        .map((p) => mapProject(p, categoryMap, tagMap)),
      articles: articles
        .filter((a) => filterItem(a))
        .slice(0, limit)
        .map((a) => mapArticle(a, categoryMap, tagMap)),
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
