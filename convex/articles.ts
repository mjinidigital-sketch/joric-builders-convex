// convex/articles.ts
import { mutation, query } from "./_generated/server";
import { v, ConvexError } from "convex/values";
import { getCurrentUser } from "./users";

const galleryValidator = v.object({
  mediaUrl: v.string(),
  mediaType: v.union(v.literal("image"), v.literal("video")),
  caption: v.optional(v.string()),
  altText: v.optional(v.string()),
  sortOrder: v.optional(v.number()),
});

const usefulLinkValidator = v.object({
  label: v.string(),
  url: v.string(),
  description: v.optional(v.string()),
  isExternal: v.optional(v.boolean()),
  sortOrder: v.optional(v.number()),
});

const articleArgs = {
  title: v.string(),
  slug: v.string(),
  summary: v.string(),
  description: v.string(),
  excerpt: v.optional(v.string()),
  readingTime: v.optional(v.number()),

  categoryId: v.optional(v.id("categories")),
  tagIds: v.optional(v.array(v.id("tags"))),
  serviceIds: v.optional(v.array(v.id("services"))),
  projectIds: v.optional(v.array(v.id("projects"))),

  status: v.union(
    v.literal("draft"),
    v.literal("published"),
    v.literal("archived")
  ),
  isFeatured: v.optional(v.boolean()),
  publishedAt: v.optional(v.number()),

  coverImage: v.optional(v.string()),
  coverImageAlt: v.optional(v.string()),

  // Hero section
  heroTitle: v.optional(v.string()),
  heroSubtitle: v.optional(v.string()),
  heroDescription: v.optional(v.string()),
  heroMediaType: v.optional(
    v.union(v.literal("image"), v.literal("video"), v.literal("none"))
  ),
  heroMediaUrl: v.optional(v.string()),
  heroMediaAlt: v.optional(v.string()),
  heroVideoThumbnail: v.optional(v.string()),
  heroCta: v.optional(v.string()),
  heroCtaUrl: v.optional(v.string()),
  heroCtaSecondary: v.optional(v.string()),
  heroCtaSecondaryUrl: v.optional(v.string()),

  // Gallery
  gallery: v.optional(v.array(galleryValidator)),

  // Useful links
  usefulLinks: v.optional(v.array(usefulLinkValidator)),

  // Author
  authorName: v.optional(v.string()),

  // SEO
  metaTitle: v.optional(v.string()),
  metaDescription: v.optional(v.string()),
  metaImage: v.optional(v.string()),
  metaImageAlt: v.optional(v.string()),
  keywords: v.optional(v.array(v.string())),
  canonicalUrl: v.optional(v.string()),
  ogTitle: v.optional(v.string()),
  ogDescription: v.optional(v.string()),
  ogImage: v.optional(v.string()),
  ogType: v.optional(v.string()),
  twitterCard: v.optional(v.string()),
  twitterTitle: v.optional(v.string()),
  twitterDescription: v.optional(v.string()),
  twitterImage: v.optional(v.string()),
  structuredDataJson: v.optional(v.string()),
  noIndex: v.optional(v.boolean()),
  noFollow: v.optional(v.boolean()),
};

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("articles").order("desc").take(500);
  },
});

export const listPublished = query({
  args: {
    limit: v.optional(v.number()),
    categoryId: v.optional(v.id("categories")),
  },
  handler: async (ctx, args) => {
    const articles = await ctx.db
      .query("articles")
      .withIndex("by_status", (q) => q.eq("status", "published"))
      .order("desc")
      .take(args.limit ?? 100);

    const filtered = args.categoryId
      ? articles.filter((a) => a.categoryId === args.categoryId)
      : articles;

    return await Promise.all(
      filtered.map(async (article) => {
        const category = article.categoryId
          ? await ctx.db.get(article.categoryId)
          : null;
        return { ...article, categoryName: category?.name, categorySlug: category?.slug };
      })
    );
  },
});

export const getRelated = query({
  args: {
    slug: v.string(),
    categoryId: v.optional(v.id("categories")),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const limit = args.limit ?? 3;
    let related = await ctx.db
      .query("articles")
      .withIndex("by_status", (q) => q.eq("status", "published"))
      .order("desc")
      .take(50);

    related = related.filter((a) => a.slug !== args.slug);
    if (args.categoryId) {
      const sameCat = related.filter((a) => a.categoryId === args.categoryId);
      const rest = related.filter((a) => a.categoryId !== args.categoryId);
      related = [...sameCat, ...rest];
    }

    return await Promise.all(
      related.slice(0, limit).map(async (article) => {
        const category = article.categoryId
          ? await ctx.db.get(article.categoryId)
          : null;
        return { ...article, categoryName: category?.name, categorySlug: category?.slug };
      })
    );
  },
});

// ── Comments ──────────────────────────────────────────────

export const listComments = query({
  args: { articleId: v.id("articles") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("articleComments")
      .withIndex("by_article_status", (q) =>
        q.eq("articleId", args.articleId).eq("status", "approved")
      )
      .order("desc")
      .take(100);
  },
});

export const createComment = mutation({
  args: {
    articleId: v.id("articles"),
    authorName: v.string(),
    authorEmail: v.optional(v.string()),
    content: v.string(),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    const user = identity ? await ctx.db
      .query("users")
      .withIndex("by_token", (q) => q.eq("tokenIdentifier", identity.tokenIdentifier))
      .first() : null;

    if (args.content.trim().length < 3) {
      throw new ConvexError("Comment is too short.");
    }
    if (args.content.length > 2000) {
      throw new ConvexError("Comment is too long (max 2000 characters).");
    }

    return await ctx.db.insert("articleComments", {
      articleId: args.articleId,
      userId: user?._id,
      authorName: args.authorName.trim(),
      authorEmail: args.authorEmail?.trim() || undefined,
      content: args.content.trim(),
      status: "approved",
    });
  },
});

// ── Reactions (likes / dislikes) ──────────────────────────

export const getReactions = query({
  args: { articleId: v.id("articles"), voterKey: v.optional(v.string()) },
  handler: async (ctx, args) => {
    const reactions = await ctx.db
      .query("articleReactions")
      .withIndex("by_article", (q) => q.eq("articleId", args.articleId))
      .collect();

    let likes = 0;
    let dislikes = 0;
    let myVote: "like" | "dislike" | null = null;

    for (const r of reactions) {
      if (r.type === "like") likes++;
      else dislikes++;
      if (args.voterKey && r.voterKey === args.voterKey) myVote = r.type;
    }

    return { likes, dislikes, myVote };
  },
});

export const react = mutation({
  args: {
    articleId: v.id("articles"),
    type: v.union(v.literal("like"), v.literal("dislike")),
    voterKey: v.string(),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    const user = identity ? await ctx.db
      .query("users")
      .withIndex("by_token", (q) => q.eq("tokenIdentifier", identity.tokenIdentifier))
      .first() : null;

    const existing = await ctx.db
      .query("articleReactions")
      .withIndex("by_article_voter", (q) =>
        q.eq("articleId", args.articleId).eq("voterKey", args.voterKey)
      )
      .first();

    if (existing) {
      if (existing.type === args.type) {
        await ctx.db.delete(existing._id); // toggle off
      } else {
        await ctx.db.patch(existing._id, { type: args.type }); // switch vote
      }
      return;
    }

    await ctx.db.insert("articleReactions", {
      articleId: args.articleId,
      userId: user?._id,
      voterKey: args.voterKey,
      type: args.type,
    });
  },
});

export const getById = query({
  args: { id: v.id("articles") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("articles")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();
  },
});

export const create = mutation({
  args: articleArgs,
  handler: async (ctx, args) => {
    const user = await getCurrentUser(ctx);
    const existing = await ctx.db
      .query("articles")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();

    if (existing) {
      throw new ConvexError(`An article with slug "${args.slug}" already exists.`);
    }

    const publishedAt =
      args.status === "published"
        ? (args.publishedAt ?? Date.now())
        : args.publishedAt;

    return await ctx.db.insert("articles", {
      ...args,
      publishedAt,
      authorId: user?._id,
      authorName: args.authorName || user?.name,
      lastEditedBy: user?._id,
    });
  },
});

export const update = mutation({
  args: {
    id: v.id("articles"),
    ...articleArgs,
  },
  handler: async (ctx, args) => {
    const { id, ...data } = args;
    const user = await getCurrentUser(ctx);
    const existing = await ctx.db.get(id);
    if (!existing) {
      throw new ConvexError("Article not found");
    }

    if (data.slug !== existing.slug) {
      const slugCollision = await ctx.db
        .query("articles")
        .withIndex("by_slug", (q) => q.eq("slug", data.slug))
        .unique();
      if (slugCollision && slugCollision._id !== id) {
        throw new ConvexError(`Slug "${data.slug}" is already in use by another article.`);
      }
    }

    const publishedAt =
      data.status === "published" && !existing.publishedAt
        ? Date.now()
        : data.publishedAt ?? existing.publishedAt;

    await ctx.db.patch(id, {
      ...data,
      publishedAt,
      lastEditedBy: user?._id,
    });
    return id;
  },
});

export const remove = mutation({
  args: { id: v.id("articles") },
  handler: async (ctx, args) => {
    const existing = await ctx.db.get(args.id);
    if (!existing) {
      throw new ConvexError("Article not found");
    }
    await ctx.db.delete(args.id);
    return args.id;
  },
});

export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});

