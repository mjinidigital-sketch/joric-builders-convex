// convex/categories.ts
import { mutation, query } from "./_generated/server";
import { v, ConvexError } from "convex/values";

export const list = query({
  args: {
    type: v.optional(
      v.union(
        v.literal("service"),
        v.literal("project"),
        v.literal("article"),
        v.literal("document")
      )
    ),
  },
  handler: async (ctx, args) => {
    if (args.type) {
      return await ctx.db
        .query("categories")
        .withIndex("by_type", (q) => q.eq("type", args.type!))
        .take(100);
    }
    return await ctx.db.query("categories").take(200);
  },
});

export const create = mutation({
  args: {
    name: v.string(),
    slug: v.string(),
    type: v.union(
      v.literal("service"),
      v.literal("project"),
      v.literal("article"),
      v.literal("document")
    ),
    description: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("categories")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();
    if (existing) {
      throw new ConvexError(`Category with slug "${args.slug}" already exists`);
    }
    return await ctx.db.insert("categories", {
      ...args,
      isActive: true,
    });
  },
});

