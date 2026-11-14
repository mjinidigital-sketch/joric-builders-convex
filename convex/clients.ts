// convex/clients.ts
import { mutation, query } from "./_generated/server";
import { requireAdmin } from "./users";
import { v } from "convex/values";

const clientArgs = {
  type: v.union(v.literal("individual"), v.literal("company")),
  name: v.string(),
  companyName: v.optional(v.string()),
  email: v.string(),
  phone: v.optional(v.string()),
  mobile: v.optional(v.string()),
  contactPerson: v.optional(v.string()),
  status: v.union(
    v.literal("active"),
    v.literal("inactive"),
    v.literal("prospect"),
    v.literal("vip")
  ),
  street: v.optional(v.string()),
  city: v.optional(v.string()),
  country: v.optional(v.string()),
  notes: v.optional(v.string()),
};

export const list = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    return await ctx.db.query("clients").order("desc").take(1000);
  },
});

export const create = mutation({
  args: clientArgs,
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const { street, city, country, ...rest } = args;
    return await ctx.db.insert("clients", {
      ...rest,
      ...(street || city || country
        ? {
            billingAddress: {
              ...(street ? { street } : {}),
              ...(city ? { city } : {}),
              ...(country ? { country } : {}),
            },
          }
        : {}),
    });
  },
});

export const update = mutation({
  args: {
    id: v.id("clients"),
    type: v.optional(clientArgs.type),
    name: v.optional(v.string()),
    companyName: v.optional(v.string()),
    email: v.optional(v.string()),
    phone: v.optional(v.string()),
    mobile: v.optional(v.string()),
    contactPerson: v.optional(v.string()),
    status: v.optional(clientArgs.status),
    street: v.optional(v.string()),
    city: v.optional(v.string()),
    country: v.optional(v.string()),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const { id, street, city, country, ...fields } = args;
    const patch: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(fields)) {
      if (value !== undefined) patch[key] = value;
    }
    if (street !== undefined || city !== undefined || country !== undefined) {
      patch.billingAddress = {
        ...(street !== undefined ? { street } : {}),
        ...(city !== undefined ? { city } : {}),
        ...(country !== undefined ? { country } : {}),
      };
    }
    await ctx.db.patch("clients", id, patch);
    return id;
  },
});

export const remove = mutation({
  args: { id: v.id("clients") },
  handler: async (ctx, { id }) => {
    await requireAdmin(ctx);
    await ctx.db.delete("clients", id);
  },
});
