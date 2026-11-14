// convex/documents.ts
// Admin CRUD + generation for all document tables:
// quotations, invoices, receipts, contracts, architecturalDesigns,
// floorPlans, billOfQuantities, documents — plus client joins.
import { mutation, query, MutationCtx, QueryCtx } from "./_generated/server";
import { requireAdmin } from "./users";
import { Doc, Id } from "./_generated/dataModel";
import { ConvexError, v } from "convex/values";

// ─── Shared validators ─────────────────────────────────────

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

const boqItemValidator = v.object({
  itemCode: v.optional(v.string()),
  description: v.string(),
  quantity: v.number(),
  unit: v.string(),
  unitRate: v.number(),
  amount: v.number(),
  laborCost: v.optional(v.number()),
  materialCost: v.optional(v.number()),
  plantCost: v.optional(v.number()),
  notes: v.optional(v.string()),
  sortOrder: v.optional(v.number()),
});

const boqSectionValidator = v.object({
  sectionTitle: v.string(),
  sectionCode: v.optional(v.string()),
  description: v.optional(v.string()),
  sortOrder: v.optional(v.number()),
  items: v.array(boqItemValidator),
});

// ─── Helpers ───────────────────────────────────────────────

type AnyCtx = QueryCtx | MutationCtx;

async function nextNumber(
  ctx: AnyCtx,
  table:
    | "quotations"
    | "invoices"
    | "receipts"
    | "contracts"
    | "architecturalDesigns"
    | "floorPlans"
    | "billOfQuantities"
    | "documents",
  field: string,
  prefix: string
): Promise<string> {
  const docs = await ctx.db.query(table).take(500);
  const year = new Date().getFullYear();
  const re = new RegExp(`^${prefix}-${year}-(\\d+)$`);
  let max = 0;
  for (const doc of docs) {
    const value = (doc as unknown as Record<string, unknown>)[field];
    if (typeof value === "string") {
      const match = re.exec(value);
      if (match) max = Math.max(max, parseInt(match[1], 10));
    }
  }
  return `${prefix}-${year}-${String(max + 1).padStart(3, "0")}`;
}

async function clientLabel(ctx: AnyCtx, clientId: Id<"clients">) {
  const client = await ctx.db.get("clients", clientId);
  const addr = client?.billingAddress ?? client;
  const clientAddress = addr
    ? [addr.street, addr.city, addr.state, addr.country]
        .filter(Boolean)
        .join(", ")
    : null;
  return {
    clientName: client?.companyName ?? client?.name ?? "Unknown client",
    clientEmail: client?.email ?? null,
    clientPhone: client?.phone ?? client?.mobile ?? null,
    clientAddress: clientAddress || null,
  };
}

function computeTotals(lineItems: Doc<"quotations">["lineItems"]) {
  const subtotal = lineItems.reduce((sum, item) => sum + item.amount, 0);
  const totalTax = lineItems.reduce(
    (sum, item) => sum + (item.amount * (item.taxRate ?? 0)) / 100,
    0
  );
  return { subtotal, totalTax, total: subtotal + totalTax };
}

function definedFields<T extends object>(obj: T): T {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(obj)) {
    if (value !== undefined) out[key] = value;
  }
  return out as T;
}

// ═══════════════════════════════════════════════════════════
// QUOTATIONS
// ═══════════════════════════════════════════════════════════

const quotationArgs = {
  clientId: v.id("clients"),
  projectId: v.optional(v.id("projects")),
  subject: v.string(),
  introText: v.optional(v.string()),
  termsAndConditions: v.optional(v.string()),
  notes: v.optional(v.string()),
  lineItems: v.array(lineItemValidator),
  currency: v.optional(v.string()),
};

export const listQuotations = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    const docs = await ctx.db.query("quotations").order("desc").take(1000);
    return await Promise.all(
      docs.map(async (doc) => ({
        ...doc,
        ...(await clientLabel(ctx, doc.clientId)),
      }))
    );
  },
});

export const getQuotation = query({
  args: { id: v.id("quotations") },
  handler: async (ctx, { id }) => {
    await requireAdmin(ctx);
    const doc = await ctx.db.get("quotations", id);
    if (!doc) return null;
    const client = await ctx.db.get("clients", doc.clientId);
    return { ...doc, client };
  },
});

export const createQuotation = mutation({
  args: {
    quoteNumber: v.optional(v.string()),
    status: v.optional(
      v.union(
        v.literal("draft"),
        v.literal("sent"),
        v.literal("accepted"),
        v.literal("declined"),
        v.literal("expired"),
        v.literal("converted")
      )
    ),
    quoteDate: v.optional(v.number()),
    validUntil: v.optional(v.number()),
    ...quotationArgs,
  },
  handler: async (ctx, args) => {
    const user = await requireAdmin(ctx);
    const { subtotal, totalTax, total } = computeTotals(args.lineItems);
    return await ctx.db.insert("quotations", {
      quoteNumber:
        args.quoteNumber ??
        (await nextNumber(ctx, "quotations", "quoteNumber", "QUO")),
      status: args.status ?? "draft",
      quoteDate: args.quoteDate ?? Date.now(),
      ...definedFields(args),
      subtotal,
      totalTax,
      total,
      createdBy: user._id,
    });
  },
});

export const updateQuotation = mutation({
  args: {
    id: v.id("quotations"),
    quoteNumber: v.optional(v.string()),
    status: v.optional(
      v.union(
        v.literal("draft"),
        v.literal("sent"),
        v.literal("accepted"),
        v.literal("declined"),
        v.literal("expired"),
        v.literal("converted")
      )
    ),
    quoteDate: v.optional(v.number()),
    validUntil: v.optional(v.number()),
    clientId: v.optional(v.id("clients")),
    projectId: v.optional(v.id("projects")),
    subject: v.optional(v.string()),
    introText: v.optional(v.string()),
    termsAndConditions: v.optional(v.string()),
    notes: v.optional(v.string()),
    lineItems: v.optional(v.array(lineItemValidator)),
    currency: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const { id, lineItems, ...fields } = args;
    const patch: Record<string, unknown> = { ...definedFields(fields) };
    if (lineItems !== undefined) {
      Object.assign(patch, computeTotals(lineItems), { lineItems });
    }
    await ctx.db.patch(
      "quotations",
      id,
      patch as unknown as Partial<Doc<"quotations">>
    );
    return id;
  },
});

export const removeQuotation = mutation({
  args: { id: v.id("quotations") },
  handler: async (ctx, { id }) => {
    await requireAdmin(ctx);
    await ctx.db.delete("quotations", id);
  },
});

// Generate an invoice draft from an accepted/sent quotation.
export const convertQuotationToInvoice = mutation({
  args: { quotationId: v.id("quotations") },
  handler: async (ctx, { quotationId }) => {
    const user = await requireAdmin(ctx);
    const quote = await ctx.db.get("quotations", quotationId);
    if (!quote) throw new ConvexError("Quotation not found");
    if (quote.invoiceId) return quote.invoiceId;

    const invoiceNumber = await nextNumber(ctx, "invoices", "invoiceNumber", "INV");
    const invoiceId = await ctx.db.insert("invoices", {
      invoiceNumber,
      clientId: quote.clientId,
      projectId: quote.projectId,
      quotationId: quote._id,
      status: "draft",
      invoiceDate: Date.now(),
      subject: quote.subject,
      introText: quote.introText,
      notes: quote.notes,
      paymentTerms: quote.termsAndConditions,
      lineItems: quote.lineItems,
      subtotal: quote.subtotal,
      totalTax: quote.totalTax,
      total: quote.total,
      amountPaid: 0,
      amountDue: quote.total,
      currency: quote.currency,
      createdBy: user._id,
    });
    await ctx.db.patch("quotations", quote._id, {
      invoiceId,
      status: "converted",
    });
    return invoiceId;
  },
});

// ═══════════════════════════════════════════════════════════
// INVOICES
// ═══════════════════════════════════════════════════════════

const invoiceArgs = {
  clientId: v.id("clients"),
  projectId: v.optional(v.id("projects")),
  subject: v.string(),
  introText: v.optional(v.string()),
  paymentTerms: v.optional(v.string()),
  termsAndConditions: v.optional(v.string()),
  notes: v.optional(v.string()),
  footerText: v.optional(v.string()),
  lineItems: v.array(lineItemValidator),
  currency: v.optional(v.string()),
};

const invoiceStatus = v.union(
  v.literal("draft"),
  v.literal("sent"),
  v.literal("partial"),
  v.literal("paid"),
  v.literal("overdue"),
  v.literal("cancelled"),
  v.literal("refunded"),
  v.literal("void")
);

export const listInvoices = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    const docs = await ctx.db.query("invoices").order("desc").take(1000);
    return await Promise.all(
      docs.map(async (doc) => ({
        ...doc,
        ...(await clientLabel(ctx, doc.clientId)),
      }))
    );
  },
});

export const getInvoice = query({
  args: { id: v.id("invoices") },
  handler: async (ctx, { id }) => {
    await requireAdmin(ctx);
    const doc = await ctx.db.get("invoices", id);
    if (!doc) return null;
    const client = await ctx.db.get("clients", doc.clientId);
    return { ...doc, client };
  },
});

export const createInvoice = mutation({
  args: {
    invoiceNumber: v.optional(v.string()),
    status: v.optional(invoiceStatus),
    invoiceDate: v.optional(v.number()),
    dueDate: v.optional(v.number()),
    ...invoiceArgs,
  },
  handler: async (ctx, args) => {
    const user = await requireAdmin(ctx);
    const { subtotal, totalTax, total } = computeTotals(args.lineItems);
    return await ctx.db.insert("invoices", {
      invoiceNumber:
        args.invoiceNumber ??
        (await nextNumber(ctx, "invoices", "invoiceNumber", "INV")),
      status: args.status ?? "draft",
      invoiceDate: args.invoiceDate ?? Date.now(),
      ...definedFields(args),
      subtotal,
      totalTax,
      total,
      amountPaid: 0,
      amountDue: total,
      createdBy: user._id,
    });
  },
});

export const updateInvoice = mutation({
  args: {
    id: v.id("invoices"),
    invoiceNumber: v.optional(v.string()),
    status: v.optional(invoiceStatus),
    invoiceDate: v.optional(v.number()),
    dueDate: v.optional(v.number()),
    clientId: v.optional(v.id("clients")),
    projectId: v.optional(v.id("projects")),
    subject: v.optional(v.string()),
    introText: v.optional(v.string()),
    paymentTerms: v.optional(v.string()),
    termsAndConditions: v.optional(v.string()),
    notes: v.optional(v.string()),
    footerText: v.optional(v.string()),
    lineItems: v.optional(v.array(lineItemValidator)),
    currency: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const { id, lineItems, ...fields } = args;
    const patch: Record<string, unknown> = { ...definedFields(fields) };
    if (lineItems !== undefined) {
      const existing = await ctx.db.get("invoices", id);
      const totals = computeTotals(lineItems);
      Object.assign(patch, totals, {
        lineItems,
        amountDue: totals.total - (existing?.amountPaid ?? 0),
      });
    }
    await ctx.db.patch(
      "invoices",
      id,
      patch as unknown as Partial<Doc<"invoices">>
    );
    return id;
  },
});

export const removeInvoice = mutation({
  args: { id: v.id("invoices") },
  handler: async (ctx, { id }) => {
    await requireAdmin(ctx);
    await ctx.db.delete("invoices", id);
  },
});

// ═══════════════════════════════════════════════════════════
// RECEIPTS (+ generation from payments)
// ═══════════════════════════════════════════════════════════

const receiptArgs = {
  paymentId: v.id("payments"),
  invoiceId: v.id("invoices"),
  clientId: v.id("clients"),
  projectId: v.optional(v.id("projects")),
  receiptDate: v.optional(v.number()),
  amount: v.number(),
  currency: v.optional(v.string()),
  method: v.optional(v.string()),
  reference: v.optional(v.string()),
  description: v.optional(v.string()),
  notes: v.optional(v.string()),
};

export const listReceipts = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    const docs = await ctx.db.query("receipts").order("desc").take(1000);
    return await Promise.all(
      docs.map(async (doc) => ({
        ...doc,
        ...(await clientLabel(ctx, doc.clientId)),
      }))
    );
  },
});

export const getReceipt = query({
  args: { id: v.id("receipts") },
  handler: async (ctx, { id }) => {
    await requireAdmin(ctx);
    const doc = await ctx.db.get("receipts", id);
    if (!doc) return null;
    const client = await ctx.db.get("clients", doc.clientId);
    return { ...doc, client };
  },
});

export const createReceipt = mutation({
  args: {
    receiptNumber: v.optional(v.string()),
    ...receiptArgs,
  },
  handler: async (ctx, args) => {
    const user = await requireAdmin(ctx);
    return await ctx.db.insert("receipts", {
      receiptNumber:
        args.receiptNumber ??
        (await nextNumber(ctx, "receipts", "receiptNumber", "RCP")),
      receiptDate: args.receiptDate ?? Date.now(),
      ...definedFields(args),
      issuedBy: user._id,
      issuedByName: user.name,
    });
  },
});

// Generate a receipt from a confirmed payment (idempotent via paymentId).
export const generateReceipt = mutation({
  args: { paymentId: v.id("payments") },
  handler: async (ctx, { paymentId }) => {
    const user = await requireAdmin(ctx);
    const payment = await ctx.db.get("payments", paymentId);
    if (!payment) throw new ConvexError("Payment not found");
    if (payment.status !== "confirmed") {
      throw new ConvexError("Only confirmed payments can be receipted");
    }
    const existing = await ctx.db
      .query("receipts")
      .withIndex("by_payment", (q) => q.eq("paymentId", paymentId))
      .first();
    if (existing) return existing._id;

    const receiptId = await ctx.db.insert("receipts", {
      receiptNumber: await nextNumber(ctx, "receipts", "receiptNumber", "RCP"),
      paymentId,
      invoiceId: payment.invoiceId,
      clientId: payment.clientId,
      projectId: payment.projectId,
      receiptDate: Date.now(),
      amount: payment.amount,
      currency: payment.currency,
      method: payment.method,
      reference: payment.reference,
      issuedBy: user._id,
      issuedByName: user.name,
    });
    await ctx.db.patch("payments", paymentId, { receiptId });
    return receiptId;
  },
});

export const removeReceipt = mutation({
  args: { id: v.id("receipts") },
  handler: async (ctx, { id }) => {
    await requireAdmin(ctx);
    await ctx.db.delete("receipts", id);
  },
});

// ═══════════════════════════════════════════════════════════
// CONTRACTS
// ═══════════════════════════════════════════════════════════

const contractArgs = {
  clientId: v.id("clients"),
  projectId: v.optional(v.id("projects")),
  quotationId: v.optional(v.id("quotations")),
  type: v.union(
    v.literal("construction"),
    v.literal("consultancy"),
    v.literal("supply"),
    v.literal("maintenance"),
    v.literal("nda"),
    v.literal("subcontractor"),
    v.literal("other")
  ),
  title: v.string(),
  scope: v.optional(v.string()),
  termsAndConditions: v.optional(v.string()),
  specialClauses: v.optional(v.string()),
  paymentSchedule: v.optional(v.string()),
  warrantyPeriod: v.optional(v.string()),
  notes: v.optional(v.string()),
  contractValue: v.optional(v.number()),
  currency: v.optional(v.string()),
};

const contractStatus = v.union(
  v.literal("draft"),
  v.literal("sent"),
  v.literal("under_review"),
  v.literal("signed"),
  v.literal("active"),
  v.literal("completed"),
  v.literal("terminated"),
  v.literal("expired")
);

export const listContracts = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    const docs = await ctx.db.query("contracts").order("desc").take(1000);
    return await Promise.all(
      docs.map(async (doc) => ({
        ...doc,
        ...(await clientLabel(ctx, doc.clientId)),
      }))
    );
  },
});

export const getContract = query({
  args: { id: v.id("contracts") },
  handler: async (ctx, { id }) => {
    await requireAdmin(ctx);
    const doc = await ctx.db.get("contracts", id);
    if (!doc) return null;
    const client = await ctx.db.get("clients", doc.clientId);
    return { ...doc, client };
  },
});

export const createContract = mutation({
  args: {
    contractNumber: v.optional(v.string()),
    status: v.optional(contractStatus),
    contractDate: v.optional(v.number()),
    startDate: v.optional(v.number()),
    endDate: v.optional(v.number()),
    ...contractArgs,
  },
  handler: async (ctx, args) => {
    const user = await requireAdmin(ctx);
    return await ctx.db.insert("contracts", {
      contractNumber:
        args.contractNumber ??
        (await nextNumber(ctx, "contracts", "contractNumber", "CON")),
      status: args.status ?? "draft",
      contractDate: args.contractDate ?? Date.now(),
      ...definedFields(args),
      createdBy: user._id,
    });
  },
});

export const updateContract = mutation({
  args: {
    id: v.id("contracts"),
    contractNumber: v.optional(v.string()),
    status: v.optional(contractStatus),
    contractDate: v.optional(v.number()),
    startDate: v.optional(v.number()),
    endDate: v.optional(v.number()),
    clientId: v.optional(v.id("clients")),
    projectId: v.optional(v.id("projects")),
    quotationId: v.optional(v.id("quotations")),
    type: v.optional(contractArgs.type),
    title: v.optional(v.string()),
    scope: v.optional(v.string()),
    termsAndConditions: v.optional(v.string()),
    specialClauses: v.optional(v.string()),
    paymentSchedule: v.optional(v.string()),
    warrantyPeriod: v.optional(v.string()),
    notes: v.optional(v.string()),
    contractValue: v.optional(v.number()),
    currency: v.optional(v.string()),
  },
  handler: async (ctx, { id, ...fields }) => {
    await requireAdmin(ctx);
    await ctx.db.patch("contracts", id, definedFields(fields));
    return id;
  },
});

export const removeContract = mutation({
  args: { id: v.id("contracts") },
  handler: async (ctx, { id }) => {
    await requireAdmin(ctx);
    await ctx.db.delete("contracts", id);
  },
});

// ═══════════════════════════════════════════════════════════
// ARCHITECTURAL DESIGNS
// ═══════════════════════════════════════════════════════════

const designArgs = {
  title: v.string(),
  description: v.optional(v.string()),
  projectId: v.optional(v.id("projects")),
  clientId: v.optional(v.id("clients")),
  designType: v.union(
    v.literal("concept"),
    v.literal("schematic"),
    v.literal("design_development"),
    v.literal("construction_documents"),
    v.literal("as_built"),
    v.literal("interior"),
    v.literal("landscape"),
    v.literal("other")
  ),
  phase: v.optional(v.string()),
  version: v.optional(v.string()),
  scale: v.optional(v.string()),
  notes: v.optional(v.string()),
};

const designStatus = v.union(
  v.literal("draft"),
  v.literal("in_review"),
  v.literal("approved"),
  v.literal("rejected"),
  v.literal("superseded"),
  v.literal("archived")
);

export const listArchitecturalDesigns = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    const docs = await ctx.db.query("architecturalDesigns").order("desc").take(1000);
    return await Promise.all(
      docs.map(async (doc) => ({
        ...doc,
        ...(doc.clientId ? await clientLabel(ctx, doc.clientId) : {}),
      }))
    );
  },
});

export const getArchitecturalDesign = query({
  args: { id: v.id("architecturalDesigns") },
  handler: async (ctx, { id }) => {
    await requireAdmin(ctx);
    const doc = await ctx.db.get("architecturalDesigns", id);
    if (!doc) return null;
    const client = doc.clientId
      ? await ctx.db.get("clients", doc.clientId)
      : null;
    return { ...doc, client };
  },
});

export const createArchitecturalDesign = mutation({
  args: {
    designNumber: v.optional(v.string()),
    status: v.optional(designStatus),
    ...designArgs,
  },
  handler: async (ctx, args) => {
    const user = await requireAdmin(ctx);
    return await ctx.db.insert("architecturalDesigns", {
      designNumber:
        args.designNumber ??
        (await nextNumber(ctx, "architecturalDesigns", "designNumber", "ARC")),
      status: args.status ?? "draft",
      ...definedFields(args),
      createdBy: user._id,
    });
  },
});

export const updateArchitecturalDesign = mutation({
  args: {
    id: v.id("architecturalDesigns"),
    designNumber: v.optional(v.string()),
    status: v.optional(designStatus),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    projectId: v.optional(v.id("projects")),
    clientId: v.optional(v.id("clients")),
    designType: v.optional(designArgs.designType),
    phase: v.optional(v.string()),
    version: v.optional(v.string()),
    scale: v.optional(v.string()),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, { id, ...fields }) => {
    await requireAdmin(ctx);
    await ctx.db.patch("architecturalDesigns", id, definedFields(fields));
    return id;
  },
});

export const removeArchitecturalDesign = mutation({
  args: { id: v.id("architecturalDesigns") },
  handler: async (ctx, { id }) => {
    await requireAdmin(ctx);
    await ctx.db.delete("architecturalDesigns", id);
  },
});

// ═══════════════════════════════════════════════════════════
// FLOOR PLANS
// ═══════════════════════════════════════════════════════════

const floorPlanArgs = {
  title: v.string(),
  description: v.optional(v.string()),
  projectId: v.optional(v.id("projects")),
  clientId: v.optional(v.id("clients")),
  architecturalDesignId: v.optional(v.id("architecturalDesigns")),
  floorLevel: v.optional(v.string()),
  floorNumber: v.optional(v.number()),
  totalArea: v.optional(v.number()),
  scale: v.optional(v.string()),
  version: v.optional(v.string()),
  notes: v.optional(v.string()),
};

export const listFloorPlans = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    const docs = await ctx.db.query("floorPlans").order("desc").take(1000);
    return await Promise.all(
      docs.map(async (doc) => ({
        ...doc,
        ...(doc.clientId ? await clientLabel(ctx, doc.clientId) : {}),
      }))
    );
  },
});

export const getFloorPlan = query({
  args: { id: v.id("floorPlans") },
  handler: async (ctx, { id }) => {
    await requireAdmin(ctx);
    const doc = await ctx.db.get("floorPlans", id);
    if (!doc) return null;
    const client = doc.clientId
      ? await ctx.db.get("clients", doc.clientId)
      : null;
    return { ...doc, client };
  },
});

export const createFloorPlan = mutation({
  args: {
    planNumber: v.optional(v.string()),
    status: v.optional(designStatus),
    ...floorPlanArgs,
  },
  handler: async (ctx, args) => {
    const user = await requireAdmin(ctx);
    return await ctx.db.insert("floorPlans", {
      planNumber:
        args.planNumber ??
        (await nextNumber(ctx, "floorPlans", "planNumber", "FLP")),
      status: args.status ?? "draft",
      ...definedFields(args),
      createdBy: user._id,
    });
  },
});

export const updateFloorPlan = mutation({
  args: {
    id: v.id("floorPlans"),
    planNumber: v.optional(v.string()),
    status: v.optional(designStatus),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    projectId: v.optional(v.id("projects")),
    clientId: v.optional(v.id("clients")),
    architecturalDesignId: v.optional(v.id("architecturalDesigns")),
    floorLevel: v.optional(v.string()),
    floorNumber: v.optional(v.number()),
    totalArea: v.optional(v.number()),
    scale: v.optional(v.string()),
    version: v.optional(v.string()),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, { id, ...fields }) => {
    await requireAdmin(ctx);
    await ctx.db.patch("floorPlans", id, definedFields(fields));
    return id;
  },
});

export const removeFloorPlan = mutation({
  args: { id: v.id("floorPlans") },
  handler: async (ctx, { id }) => {
    await requireAdmin(ctx);
    await ctx.db.delete("floorPlans", id);
  },
});

// ═══════════════════════════════════════════════════════════
// BILL OF QUANTITIES
// ═══════════════════════════════════════════════════════════

const boqArgs = {
  title: v.string(),
  description: v.optional(v.string()),
  projectId: v.optional(v.id("projects")),
  clientId: v.optional(v.id("clients")),
  quotationId: v.optional(v.id("quotations")),
  contractId: v.optional(v.id("contracts")),
  architecturalDesignId: v.optional(v.id("architecturalDesigns")),
  version: v.optional(v.string()),
  sections: v.array(boqSectionValidator),
  currency: v.optional(v.string()),
  preamble: v.optional(v.string()),
  notes: v.optional(v.string()),
};

const boqStatus = v.union(
  v.literal("draft"),
  v.literal("in_review"),
  v.literal("approved"),
  v.literal("sent"),
  v.literal("accepted"),
  v.literal("superseded"),
  v.literal("archived")
);

function computeBoqTotals(sections: Doc<"billOfQuantities">["sections"]) {
  const subtotal = sections.reduce(
    (sum, section) =>
      sum + section.items.reduce((s, item) => s + item.amount, 0),
    0
  );
  return { subtotal, grandTotal: subtotal };
}

export const listBillOfQuantities = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    const docs = await ctx.db.query("billOfQuantities").order("desc").take(1000);
    return await Promise.all(
      docs.map(async (doc) => ({
        ...doc,
        ...(doc.clientId ? await clientLabel(ctx, doc.clientId) : {}),
      }))
    );
  },
});

export const getBillOfQuantities = query({
  args: { id: v.id("billOfQuantities") },
  handler: async (ctx, { id }) => {
    await requireAdmin(ctx);
    const doc = await ctx.db.get("billOfQuantities", id);
    if (!doc) return null;
    const client = doc.clientId
      ? await ctx.db.get("clients", doc.clientId)
      : null;
    return { ...doc, client };
  },
});

export const createBillOfQuantities = mutation({
  args: {
    boqNumber: v.optional(v.string()),
    status: v.optional(boqStatus),
    ...boqArgs,
  },
  handler: async (ctx, args) => {
    const user = await requireAdmin(ctx);
    const { subtotal, grandTotal } = computeBoqTotals(args.sections);
    return await ctx.db.insert("billOfQuantities", {
      boqNumber:
        args.boqNumber ??
        (await nextNumber(ctx, "billOfQuantities", "boqNumber", "BOQ")),
      status: args.status ?? "draft",
      ...definedFields(args),
      subtotal,
      grandTotal,
      createdBy: user._id,
    });
  },
});

export const updateBillOfQuantities = mutation({
  args: {
    id: v.id("billOfQuantities"),
    boqNumber: v.optional(v.string()),
    status: v.optional(boqStatus),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    projectId: v.optional(v.id("projects")),
    clientId: v.optional(v.id("clients")),
    quotationId: v.optional(v.id("quotations")),
    contractId: v.optional(v.id("contracts")),
    architecturalDesignId: v.optional(v.id("architecturalDesigns")),
    version: v.optional(v.string()),
    sections: v.optional(v.array(boqSectionValidator)),
    currency: v.optional(v.string()),
    preamble: v.optional(v.string()),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, { id, sections, ...fields }) => {
    await requireAdmin(ctx);
    const patch: Record<string, unknown> = { ...definedFields(fields) };
    if (sections !== undefined) {
      Object.assign(patch, computeBoqTotals(sections), { sections });
    }
    await ctx.db.patch(
      "billOfQuantities",
      id,
      patch as unknown as Partial<Doc<"billOfQuantities">>
    );
    return id;
  },
});

export const removeBillOfQuantities = mutation({
  args: { id: v.id("billOfQuantities") },
  handler: async (ctx, { id }) => {
    await requireAdmin(ctx);
    await ctx.db.delete("billOfQuantities", id);
  },
});

// ═══════════════════════════════════════════════════════════
// GENERAL DOCUMENTS
// ═══════════════════════════════════════════════════════════

const generalDocArgs = {
  title: v.string(),
  description: v.optional(v.string()),
  projectId: v.optional(v.id("projects")),
  clientId: v.optional(v.id("clients")),
  type: v.union(
    v.literal("permit"),
    v.literal("report"),
    v.literal("specification"),
    v.literal("inspection"),
    v.literal("compliance"),
    v.literal("insurance"),
    v.literal("warranty"),
    v.literal("handover"),
    v.literal("meeting_minutes"),
    v.literal("progress_report"),
    v.literal("environmental"),
    v.literal("safety"),
    v.literal("other")
  ),
  status: v.optional(
    v.union(
      v.literal("draft"),
      v.literal("active"),
      v.literal("expired"),
      v.literal("archived")
    )
  ),
  documentDate: v.optional(v.number()),
  expiryDate: v.optional(v.number()),
  issuedBy: v.optional(v.string()),
  notes: v.optional(v.string()),
  version: v.optional(v.string()),
};

export const listDocuments = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    const docs = await ctx.db.query("documents").order("desc").take(1000);
    return await Promise.all(
      docs.map(async (doc) => ({
        ...doc,
        ...(doc.clientId ? await clientLabel(ctx, doc.clientId) : {}),
      }))
    );
  },
});

export const getDocument = query({
  args: { id: v.id("documents") },
  handler: async (ctx, { id }) => {
    await requireAdmin(ctx);
    const doc = await ctx.db.get("documents", id);
    if (!doc) return null;
    const client = doc.clientId
      ? await ctx.db.get("clients", doc.clientId)
      : null;
    return { ...doc, client };
  },
});

export const createDocument = mutation({
  args: {
    documentNumber: v.optional(v.string()),
    ...generalDocArgs,
  },
  handler: async (ctx, args) => {
    const user = await requireAdmin(ctx);
    return await ctx.db.insert("documents", {
      documentNumber:
        args.documentNumber ??
        (await nextNumber(ctx, "documents", "documentNumber", "DOC")),
      status: args.status ?? "draft",
      documentDate: args.documentDate ?? Date.now(),
      ...definedFields(args),
      createdBy: user._id,
    });
  },
});

export const updateDocument = mutation({
  args: {
    id: v.id("documents"),
    documentNumber: v.optional(v.string()),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    projectId: v.optional(v.id("projects")),
    clientId: v.optional(v.id("clients")),
    type: v.optional(generalDocArgs.type),
    status: v.optional(generalDocArgs.status),
    documentDate: v.optional(v.number()),
    expiryDate: v.optional(v.number()),
    issuedBy: v.optional(v.string()),
    notes: v.optional(v.string()),
    version: v.optional(v.string()),
  },
  handler: async (ctx, { id, ...fields }) => {
    await requireAdmin(ctx);
    await ctx.db.patch("documents", id, definedFields(fields));
    return id;
  },
});

export const removeDocument = mutation({
  args: { id: v.id("documents") },
  handler: async (ctx, { id }) => {
    await requireAdmin(ctx);
    await ctx.db.delete("documents", id);
  },
});

