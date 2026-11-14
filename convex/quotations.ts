// convex/quotations.ts
import { mutation, query } from "./_generated/server";
import { v, ConvexError } from "convex/values";
import { getCurrentUser } from "./users";

const lineItemValidator = v.object({
  description: v.string(),
  quantity: v.number(),
  unit: v.optional(v.string()),
  unitPrice: v.number(),
  discount: v.optional(v.number()),
  taxRate: v.optional(v.number()),
  amount: v.number(),
  notes: v.optional(v.string()),
  sortOrder: v.optional(v.number()),
});

export const list = query({
  args: {},
  handler: async (ctx) => {
    const quotations = await ctx.db.query("quotations").order("desc").collect();

    return await Promise.all(
      quotations.map(async (quote) => {
        const client = await ctx.db.get("clients", quote.clientId);
        const project = quote.projectId ? await ctx.db.get("projects", quote.projectId) : null;
        return {
          ...quote,
          clientName: client?.companyName || client?.name || "Unknown Client",
          clientEmail: client?.email || "",
          clientPhone: client?.phone || client?.mobile || "",
          projectName: project?.title || null,
        };
      })
    );
  },
});

export const get = query({
  args: { id: v.id("quotations") },
  handler: async (ctx, args) => {
    const quote = await ctx.db.get("quotations", args.id);
    if (!quote) return null;

    const [client, project] = await Promise.all([
      ctx.db.get("clients", quote.clientId),
      quote.projectId ? ctx.db.get("projects", quote.projectId) : null,
    ]);

    return {
      ...quote,
      client,
      project,
    };
  },
});

export const create = mutation({
  args: {
    quoteNumber: v.string(),
    revision: v.optional(v.number()),
    clientId: v.id("clients"),
    projectId: v.optional(v.id("projects")),
    serviceIds: v.optional(v.array(v.id("services"))),
    status: v.union(
      v.literal("draft"),
      v.literal("sent"),
      v.literal("accepted"),
      v.literal("declined"),
      v.literal("expired"),
      v.literal("converted")
    ),
    quoteDate: v.number(),
    validUntil: v.optional(v.number()),
    subject: v.string(),
    introText: v.optional(v.string()),
    termsAndConditions: v.optional(v.string()),
    notes: v.optional(v.string()),
    lineItems: v.array(lineItemValidator),
    subtotal: v.number(),
    totalDiscount: v.optional(v.number()),
    totalTax: v.optional(v.number()),
    total: v.number(),
    currency: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await getCurrentUser(ctx);
    return await ctx.db.insert("quotations", {
      ...args,
      createdBy: user?._id,
    });
  },
});

export const update = mutation({
  args: {
    id: v.id("quotations"),
    quoteNumber: v.string(),
    revision: v.optional(v.number()),
    clientId: v.id("clients"),
    projectId: v.optional(v.id("projects")),
    serviceIds: v.optional(v.array(v.id("services"))),
    status: v.union(
      v.literal("draft"),
      v.literal("sent"),
      v.literal("accepted"),
      v.literal("declined"),
      v.literal("expired"),
      v.literal("converted")
    ),
    quoteDate: v.number(),
    validUntil: v.optional(v.number()),
    subject: v.string(),
    introText: v.optional(v.string()),
    termsAndConditions: v.optional(v.string()),
    notes: v.optional(v.string()),
    lineItems: v.array(lineItemValidator),
    subtotal: v.number(),
    totalDiscount: v.optional(v.number()),
    totalTax: v.optional(v.number()),
    total: v.number(),
    currency: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await getCurrentUser(ctx);
    const { id, ...data } = args;
    await ctx.db.patch("quotations", id, {
      ...data,
      lastEditedBy: user?._id,
    });
    return id;
  },
});

export const remove = mutation({
  args: { id: v.id("quotations") },
  handler: async (ctx, args) => {
    await getCurrentUser(ctx);
    await ctx.db.delete("quotations", args.id);
  },
});

export const convertToInvoice = mutation({
  args: {
    quoteId: v.id("quotations"),
    invoiceNumber: v.string(),
    dueDate: v.optional(v.number()),
    paymentTerms: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await getCurrentUser(ctx);
    const quote = await ctx.db.get("quotations", args.quoteId);
    if (!quote) throw new ConvexError("Quotation not found");

    const now = Date.now();
    const invoiceId = await ctx.db.insert("invoices", {
      invoiceNumber: args.invoiceNumber,
      clientId: quote.clientId,
      projectId: quote.projectId,
      quotationId: quote._id,
      serviceIds: quote.serviceIds,
      status: "draft",
      invoiceDate: now,
      dueDate: args.dueDate || now + 30 * 24 * 60 * 60 * 1000,
      subject: quote.subject,
      introText: quote.introText,
      paymentTerms: args.paymentTerms || "Net 30 days",
      termsAndConditions: quote.termsAndConditions,
      notes: quote.notes,
      lineItems: quote.lineItems,
      subtotal: quote.subtotal,
      totalDiscount: quote.totalDiscount,
      totalTax: quote.totalTax,
      total: quote.total,
      amountPaid: 0,
      amountDue: quote.total,
      currency: quote.currency || "KES",
      createdBy: user?._id,
    });

    await ctx.db.patch("quotations", quote._id, {
      status: "converted",
      invoiceId: invoiceId,
    });

    return invoiceId;
  },
});
