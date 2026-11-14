// convex/projects.ts
import { mutation, query } from "./_generated/server";
import { Doc } from "./_generated/dataModel";
import { v, ConvexError } from "convex/values";
import { getCurrentUser } from "./users";

const faqValidator = v.object({
  question: v.string(),
  answer: v.string(),
  sortOrder: v.optional(v.number()),
});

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

const statValidator = v.object({
  label: v.string(),
  value: v.string(),
  unit: v.optional(v.string()),
  sortOrder: v.optional(v.number()),
});

const projectArgs = {
  title: v.string(),
  slug: v.string(),
  summary: v.string(),
  description: v.string(),
  excerpt: v.optional(v.string()),
  clientName: v.optional(v.string()),
  clientId: v.optional(v.id("clients")),

  categoryId: v.optional(v.id("categories")),
  tagIds: v.optional(v.array(v.id("tags"))),
  serviceIds: v.optional(v.array(v.id("services"))),

  status: v.union(
    v.literal("draft"),
    v.literal("published"),
    v.literal("archived")
  ),
  projectStatus: v.union(
    v.literal("planning"),
    v.literal("in_progress"),
    v.literal("completed"),
    v.literal("on_hold"),
    v.literal("cancelled")
  ),
  isFeatured: v.optional(v.boolean()),
  sortOrder: v.optional(v.number()),
  publishedAt: v.optional(v.number()),
  projectStartDate: v.optional(v.number()),
  projectEndDate: v.optional(v.number()),
  projectDuration: v.optional(v.string()),

  location: v.optional(v.string()),
  street: v.optional(v.string()),
  city: v.optional(v.string()),
  state: v.optional(v.string()),
  postalCode: v.optional(v.string()),
  country: v.optional(v.string()),
  areaServed: v.optional(v.array(v.string())),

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

  // FAQ
  faqs: v.optional(v.array(faqValidator)),

  // Useful links
  usefulLinks: v.optional(v.array(usefulLinkValidator)),

  // Key stats
  stats: v.optional(v.array(statValidator)),

  // Value
  projectValue: v.optional(v.number()),
  currency: v.optional(v.string()),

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
    return await ctx.db.query("projects").order("desc").take(500);
  },
});

export const listPublished = query({
  args: {
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const projects = await ctx.db
      .query("projects")
      .withIndex("by_status", (q) => q.eq("status", "published"))
      .take(args.limit ?? 100);

    return await Promise.all(
      projects.map(async (project) => {
        const category = project.categoryId
          ? await ctx.db.get(project.categoryId)
          : null;
        return {
          ...project,
          categoryName: category?.name,
          categorySlug: category?.slug,
        };
      })
    );
  },
});

export const getById = query({
  args: { id: v.id("projects") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    const project = await ctx.db
      .query("projects")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();

    if (!project) return null;

    const category = project.categoryId
      ? await ctx.db.get(project.categoryId)
      : null;

    return {
      ...project,
      category,
    };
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
    let related: Doc<"projects">[] = [];

    if (args.categoryId) {
      related = await ctx.db
        .query("projects")
        .withIndex("by_category", (q) => q.eq("categoryId", args.categoryId!))
        .filter((q) =>
          q.and(
            q.eq(q.field("status"), "published"),
            q.neq(q.field("slug"), args.slug)
          )
        )
        .take(limit);
    }

    if (related.length < limit) {
      const more = await ctx.db
        .query("projects")
        .withIndex("by_status", (q) => q.eq("status", "published"))
        .filter((q) => q.neq(q.field("slug"), args.slug))
        .take(limit * 2);

      const existingIds = new Set(related.map((r) => r._id));
      for (const item of more) {
        if (!existingIds.has(item._id) && related.length < limit) {
          related.push(item);
          existingIds.add(item._id);
        }
      }
    }

    return await Promise.all(
      related.map(async (item) => {
        const category: Doc<"categories"> | null = item.categoryId
          ? await ctx.db.get(item.categoryId)
          : null;
        return {
          ...item,
          categoryName: category?.name,
          categorySlug: category?.slug,
        };
      })
    );
  },
});

export const create = mutation({
  args: projectArgs,
  handler: async (ctx, args) => {
    const user = await getCurrentUser(ctx);
    const existing = await ctx.db
      .query("projects")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();

    if (existing) {
      throw new ConvexError(`A project with slug "${args.slug}" already exists.`);
    }

    const publishedAt =
      args.status === "published"
        ? (args.publishedAt ?? Date.now())
        : args.publishedAt;

    return await ctx.db.insert("projects", {
      ...args,
      publishedAt,
      authorId: user?._id,
      lastEditedBy: user?._id,
    });
  },
});

export const update = mutation({
  args: {
    id: v.id("projects"),
    ...projectArgs,
  },
  handler: async (ctx, args) => {
    const { id, ...data } = args;
    const user = await getCurrentUser(ctx);
    const existing = await ctx.db.get(id);
    if (!existing) {
      throw new ConvexError("Project not found");
    }

    if (data.slug !== existing.slug) {
      const slugCollision = await ctx.db
        .query("projects")
        .withIndex("by_slug", (q) => q.eq("slug", data.slug))
        .unique();
      if (slugCollision && slugCollision._id !== id) {
        throw new ConvexError(`Slug "${data.slug}" is already in use by another project.`);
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
  args: { id: v.id("projects") },
  handler: async (ctx, args) => {
    const existing = await ctx.db.get(args.id);
    if (!existing) {
      throw new ConvexError("Project not found");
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

