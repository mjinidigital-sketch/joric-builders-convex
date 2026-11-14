// convex/invoices.ts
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
    const invoices = await ctx.db.query("invoices").order("desc").collect();

    return await Promise.all(
      invoices.map(async (invoice) => {
        const client = await ctx.db.get("clients", invoice.clientId);
        const project = invoice.projectId ? await ctx.db.get("projects", invoice.projectId) : null;
        return {
          ...invoice,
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
  args: { id: v.id("invoices") },
  handler: async (ctx, args) => {
    const invoice = await ctx.db.get("invoices", args.id);
    if (!invoice) return null;

    const [client, project, payments] = await Promise.all([
      ctx.db.get("clients", invoice.clientId),
      invoice.projectId ? ctx.db.get("projects", invoice.projectId) : null,
      ctx.db
        .query("payments")
        .withIndex("by_invoice", (q) => q.eq("invoiceId", invoice._id))
        .collect(),
    ]);

    return {
      ...invoice,
      client,
      project,
      payments,
    };
  },
});

export const create = mutation({
  args: {
    invoiceNumber: v.string(),
    clientId: v.id("clients"),
    projectId: v.optional(v.id("projects")),
    quotationId: v.optional(v.id("quotations")),
    contractId: v.optional(v.id("contracts")),
    serviceIds: v.optional(v.array(v.id("services"))),
    status: v.union(
      v.literal("draft"),
      v.literal("sent"),
      v.literal("partial"),
      v.literal("paid"),
      v.literal("overdue"),
      v.literal("cancelled"),
      v.literal("refunded"),
      v.literal("void")
    ),
    invoiceDate: v.number(),
    dueDate: v.optional(v.number()),
    subject: v.string(),
    introText: v.optional(v.string()),
    paymentTerms: v.optional(v.string()),
    termsAndConditions: v.optional(v.string()),
    notes: v.optional(v.string()),
    footerText: v.optional(v.string()),
    lineItems: v.array(lineItemValidator),
    subtotal: v.number(),
    totalDiscount: v.optional(v.number()),
    totalTax: v.optional(v.number()),
    total: v.number(),
    currency: v.optional(v.string()),
    bankName: v.optional(v.string()),
    accountName: v.optional(v.string()),
    accountNumber: v.optional(v.string()),
    routingNumber: v.optional(v.string()),
    swiftCode: v.optional(v.string()),
    paymentReference: v.optional(v.string()),
    paymentLink: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await getCurrentUser(ctx);
    const amountPaid = 0;
    const amountDue = args.total;

    return await ctx.db.insert("invoices", {
      ...args,
      amountPaid,
      amountDue,
      createdBy: user?._id,
    });
  },
});

export const update = mutation({
  args: {
    id: v.id("invoices"),
    invoiceNumber: v.string(),
    clientId: v.id("clients"),
    projectId: v.optional(v.id("projects")),
    quotationId: v.optional(v.id("quotations")),
    contractId: v.optional(v.id("contracts")),
    serviceIds: v.optional(v.array(v.id("services"))),
    status: v.union(
      v.literal("draft"),
      v.literal("sent"),
      v.literal("partial"),
      v.literal("paid"),
      v.literal("overdue"),
      v.literal("cancelled"),
      v.literal("refunded"),
      v.literal("void")
    ),
    invoiceDate: v.number(),
    dueDate: v.optional(v.number()),
    subject: v.string(),
    introText: v.optional(v.string()),
    paymentTerms: v.optional(v.string()),
    termsAndConditions: v.optional(v.string()),
    notes: v.optional(v.string()),
    footerText: v.optional(v.string()),
    lineItems: v.array(lineItemValidator),
    subtotal: v.number(),
    totalDiscount: v.optional(v.number()),
    totalTax: v.optional(v.number()),
    total: v.number(),
    amountPaid: v.optional(v.number()),
    amountDue: v.optional(v.number()),
    currency: v.optional(v.string()),
    bankName: v.optional(v.string()),
    accountName: v.optional(v.string()),
    accountNumber: v.optional(v.string()),
    routingNumber: v.optional(v.string()),
    swiftCode: v.optional(v.string()),
    paymentReference: v.optional(v.string()),
    paymentLink: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await getCurrentUser(ctx);
    const { id, ...data } = args;
    await ctx.db.patch("invoices", id, {
      ...data,
      lastEditedBy: user?._id,
    });
    return id;
  },
});

export const remove = mutation({
  args: { id: v.id("invoices") },
  handler: async (ctx, args) => {
    await getCurrentUser(ctx);
    await ctx.db.delete("invoices", args.id);
  },
});

export const recordPayment = mutation({
  args: {
    invoiceId: v.id("invoices"),
    amount: v.number(),
    paymentDate: v.number(),
    method: v.union(
      v.literal("bank_transfer"),
      v.literal("cash"),
      v.literal("cheque"),
      v.literal("card"),
      v.literal("mobile_money"),
      v.literal("online"),
      v.literal("other")
    ),
    reference: v.optional(v.string()),
    notes: v.optional(v.string()),
    generateReceipt: v.optional(v.boolean()),
    receiptNumber: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await getCurrentUser(ctx);
    const invoice = await ctx.db.get("invoices", args.invoiceId);
    if (!invoice) throw new ConvexError("Invoice not found");

    const currentPaid = invoice.amountPaid || 0;
    const newPaid = currentPaid + args.amount;
    const newDue = Math.max(0, invoice.total - newPaid);
    const newStatus = newDue <= 0 ? "paid" : "partial";

    // 1. Create payment record
    const paymentId = await ctx.db.insert("payments", {
      invoiceId: invoice._id,
      clientId: invoice.clientId,
      projectId: invoice.projectId,
      paymentDate: args.paymentDate,
      amount: args.amount,
      currency: invoice.currency || "KES",
      method: args.method,
      reference: args.reference,
      notes: args.notes,
      status: "confirmed",
      confirmedAt: Date.now(),
      confirmedBy: user?._id,
      recordedBy: user?._id,
    });

    // 2. Generate receipt if requested
    let receiptId = undefined;
    if (args.generateReceipt) {
      const rNum = args.receiptNumber || `RCP-${Date.now().toString().slice(-6)}`;
      receiptId = await ctx.db.insert("receipts", {
        receiptNumber: rNum,
        paymentId,
        invoiceId: invoice._id,
        clientId: invoice.clientId,
        projectId: invoice.projectId,
        receiptDate: args.paymentDate,
        amount: args.amount,
        currency: invoice.currency || "KES",
        method: args.method,
        reference: args.reference,
        description: `Payment received for ${invoice.invoiceNumber}`,
        notes: args.notes,
        issuedBy: user?._id,
        issuedByName: user?.name,
      });

      await ctx.db.patch("payments", paymentId, { receiptId });
    }

    // 3. Update invoice
    await ctx.db.patch("invoices", invoice._id, {
      amountPaid: newPaid,
      amountDue: newDue,
      status: newStatus,
      paidAt: newStatus === "paid" ? Date.now() : undefined,
    });

    return { paymentId, receiptId };
  },
});
