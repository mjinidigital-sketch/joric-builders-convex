// convex/siteSettings.ts
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { getCurrentUser, requireAdmin } from "./users";

export const get = query({
  args: { key: v.optional(v.string()) },
  handler: async (ctx, args) => {
    const key = args.key ?? "global";
    const settings = await ctx.db
      .query("siteSettings")
      .withIndex("by_key", (q) => q.eq("key", key))
      .first();

    if (!settings) {
      // Return sensible defaults for Joric Builders
      return {
        key: "global",
        siteName: "Joric Builders",
        siteTagline: "Engineered Excellence in Construction & Architectural Design",
        siteDescription: "Premier commercial and residential construction, architectural designs, and project consultancy.",
        logoUrl: "/logo.png",
        email: "info@joricbuilders.com",
        phone: "+254 700 000 000",
        address: "Joric Tower, Suite 400, Construction Way, Nairobi, Kenya",
        businessRegistration: "CPR/2020/98765",
        taxId: "P051234567Z",
        licenseNumber: "NCA-CLASS-1-BUILDING",
        defaultCurrency: "KES",
        defaultPaymentTerms: "Net 30 days from invoice date",
        defaultTaxRate: 16,
        invoicePrefix: "INV-",
        quotePrefix: "QUO-",
        receiptPrefix: "RCP-",
        contractPrefix: "CON-",
        boqPrefix: "BOQ-",
      };
    }
    return settings;
  },
});

export const update = mutation({
  args: {
    key: v.optional(v.string()),
    siteName: v.optional(v.string()),
    siteTagline: v.optional(v.string()),
    siteDescription: v.optional(v.string()),
    logoUrl: v.optional(v.string()),
    faviconUrl: v.optional(v.string()),
    email: v.optional(v.string()),
    phone: v.optional(v.string()),
    whatsapp: v.optional(v.string()),
    address: v.optional(v.string()),
    mapEmbedUrl: v.optional(v.string()),
    facebook: v.optional(v.string()),
    instagram: v.optional(v.string()),
    twitter: v.optional(v.string()),
    linkedin: v.optional(v.string()),
    youtube: v.optional(v.string()),
    tiktok: v.optional(v.string()),
    defaultMetaTitle: v.optional(v.string()),
    defaultMetaDescription: v.optional(v.string()),
    defaultMetaImage: v.optional(v.string()),
    defaultKeywords: v.optional(v.array(v.string())),
    googleAnalyticsId: v.optional(v.string()),
    googleTagManagerId: v.optional(v.string()),
    googleSiteVerification: v.optional(v.string()),
    businessRegistration: v.optional(v.string()),
    taxId: v.optional(v.string()),
    licenseNumber: v.optional(v.string()),
    defaultCurrency: v.optional(v.string()),
    defaultPaymentTerms: v.optional(v.string()),
    defaultTaxRate: v.optional(v.number()),
    invoicePrefix: v.optional(v.string()),
    quotePrefix: v.optional(v.string()),
    receiptPrefix: v.optional(v.string()),
    contractPrefix: v.optional(v.string()),
    boqPrefix: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await getCurrentUser(ctx);
    const key = args.key ?? "global";
    const existing = await ctx.db
      .query("siteSettings")
      .withIndex("by_key", (q) => q.eq("key", key))
      .first();

    if (existing) {
      await ctx.db.patch("siteSettings", existing._id, args);
      return existing._id;
    } else {
      return await ctx.db.insert("siteSettings", {
        key,
        ...args,
      });
    }
  },
});

export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    return await ctx.storage.generateUploadUrl();
  },
});

export const fileUrl = query({
  args: { storageId: v.id("_storage") },
  handler: async (ctx, { storageId }) => {
    await requireAdmin(ctx);
    return await ctx.storage.getUrl(storageId);
  },
});
