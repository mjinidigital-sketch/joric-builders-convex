/**
 * Joric Builders – Convex Schema
 * Complete production schema for a construction business website and CMS.
 * Covers: Content (Services, Projects, Articles), Clients, Financial documents
 * (Quotations, Invoices, Receipts, Payments, Contracts), Construction docs
 * (Architectural Designs, Floor Plans, Bill of Quantities), and all SEO/media.
 */

import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

// ─────────────────────────────────────────────
// Shared sub-object validators (inline, reused via v.object)
// ─────────────────────────────────────────────

/** Reusable SEO block embedded in every content document */
const seoFields = {
  metaTitle: v.optional(v.string()),
  metaDescription: v.optional(v.string()),
  metaImage: v.optional(v.string()),       // Storage URL or external URL
  metaImageAlt: v.optional(v.string()),
  keywords: v.optional(v.array(v.string())),
  canonicalUrl: v.optional(v.string()),
  ogTitle: v.optional(v.string()),
  ogDescription: v.optional(v.string()),
  ogImage: v.optional(v.string()),
  ogType: v.optional(v.string()),          // "article" | "website" | "product"
  twitterCard: v.optional(v.string()),     // "summary" | "summary_large_image"
  twitterTitle: v.optional(v.string()),
  twitterDescription: v.optional(v.string()),
  twitterImage: v.optional(v.string()),
  structuredDataJson: v.optional(v.string()), // JSON-LD as string
  noIndex: v.optional(v.boolean()),
  noFollow: v.optional(v.boolean()),
};

/** Hero section block embedded in Services, Projects, Articles */
const heroFields = {
  heroTitle: v.optional(v.string()),
  heroSubtitle: v.optional(v.string()),
  heroDescription: v.optional(v.string()),
  heroMediaType: v.optional(
    v.union(v.literal("image"), v.literal("video"), v.literal("none"))
  ),
  heroMediaUrl: v.optional(v.string()),    // Storage URL or external URL
  heroMediaAlt: v.optional(v.string()),
  heroVideoThumbnail: v.optional(v.string()),
  heroCta: v.optional(v.string()),         // Call-to-action text
  heroCtaUrl: v.optional(v.string()),
  heroCtaSecondary: v.optional(v.string()),
  heroCtaSecondaryUrl: v.optional(v.string()),
};

/** A single FAQ item */
const faqItemValidator = v.object({
  question: v.string(),
  answer: v.string(),
  sortOrder: v.optional(v.number()),
});

/** A single gallery item (image or video) */
const galleryItemValidator = v.object({
  mediaUrl: v.string(),
  mediaType: v.union(v.literal("image"), v.literal("video")),
  caption: v.optional(v.string()),
  altText: v.optional(v.string()),
  sortOrder: v.optional(v.number()),
});

/** A useful link / backlink resource */
const usefulLinkValidator = v.object({
  label: v.string(),
  url: v.string(),
  description: v.optional(v.string()),
  isExternal: v.optional(v.boolean()),
  sortOrder: v.optional(v.number()),
});

/** Address sub-object */
const addressFields = {
  street: v.optional(v.string()),
  city: v.optional(v.string()),
  state: v.optional(v.string()),
  postalCode: v.optional(v.string()),
  country: v.optional(v.string()),
};

/** Line item used in invoices, quotations, BOQ */
const lineItemValidator = v.object({
  description: v.string(),
  quantity: v.number(),
  unit: v.optional(v.string()),            // e.g. "m²", "hrs", "pcs"
  unitPrice: v.number(),
  discount: v.optional(v.number()),        // percentage
  taxRate: v.optional(v.number()),         // percentage
  amount: v.number(),                      // quantity * unitPrice after discounts
  notes: v.optional(v.string()),
  sortOrder: v.optional(v.number()),
});

/** Signature record embedded in contracts / receipts */
const signatureValidator = v.object({
  signerName: v.string(),
  signerRole: v.optional(v.string()),
  signedAt: v.optional(v.number()),        // Unix ms
  signatureImageUrl: v.optional(v.string()),
  ipAddress: v.optional(v.string()),
});

export default defineSchema({

  // ═══════════════════════════════════════════
  // USERS & AUTH
  // ═══════════════════════════════════════════

  users: defineTable({
    name: v.string(),
    email: v.string(),
    mobile: v.optional(v.string()),
    role: v.union(
      v.literal("admin"),
      v.literal("editor"),
      v.literal("viewer"),
      v.literal("user")
    ),
    profileImage: v.optional(v.string()),
    tokenIdentifier: v.string(),
    isActive: v.optional(v.boolean()),
    bio: v.optional(v.string()),
    lastLoginAt: v.optional(v.number()),
    // Storage-based profile image (uploaded via admin)
    profileImageId: v.optional(v.string()),
    imageTitle: v.optional(v.string()),
    imageAlt: v.optional(v.string()),
    imageCaption: v.optional(v.string()),
  })
    .index("by_token", ["tokenIdentifier"])
    .index("by_email", ["email"])
    .index("by_role", ["role"])
    .searchIndex("by_name", { searchField: "name" }),

  // ═══════════════════════════════════════════
  // CATEGORIES (shared across content types)
  // ═══════════════════════════════════════════

  categories: defineTable({
    name: v.string(),
    slug: v.string(),
    description: v.optional(v.string()),
    type: v.union(
      v.literal("service"),
      v.literal("project"),
      v.literal("article"),
      v.literal("document")
    ),
    parentId: v.optional(v.id("categories")),
    coverImage: v.optional(v.string()),
    sortOrder: v.optional(v.number()),
    isActive: v.optional(v.boolean()),
  })
    .index("by_slug", ["slug"])
    .index("by_type", ["type"])
    .index("by_parent", ["parentId"])
    .searchIndex("search_name", { searchField: "name" }),

  // ═══════════════════════════════════════════
  // TAGS (shared across content types)
  // ═══════════════════════════════════════════

  tags: defineTable({
    name: v.string(),
    slug: v.string(),
    color: v.optional(v.string()),
    type: v.optional(v.string()),          // "service" | "project" | "article"
  })
    .index("by_slug", ["slug"])
    .index("by_type", ["type"]),

  // ═══════════════════════════════════════════
  // SERVICES
  // ═══════════════════════════════════════════

  services: defineTable({
    // Basic info
    title: v.string(),
    slug: v.string(),
    summary: v.string(),
    description: v.string(),              // Rich HTML/Markdown content
    excerpt: v.optional(v.string()),

    // Classification
    categoryId: v.optional(v.id("categories")),
    tagIds: v.optional(v.array(v.id("tags"))),

    // Status & visibility
    status: v.union(
      v.literal("draft"),
      v.literal("published"),
      v.literal("archived")
    ),
    isFeatured: v.optional(v.boolean()),
    sortOrder: v.optional(v.number()),
    publishedAt: v.optional(v.number()),

    // Thumbnail / cover
    coverImage: v.optional(v.string()),
    coverImageAlt: v.optional(v.string()),
    iconUrl: v.optional(v.string()),

    // Hero section
    ...heroFields,

    // Gallery (embedded – max ~50 items)
    gallery: v.optional(v.array(galleryItemValidator)),

    // FAQ
    faqs: v.optional(v.array(faqItemValidator)),

    // Useful links / backlinks
    usefulLinks: v.optional(v.array(usefulLinkValidator)),

    // Key features / benefits list
    features: v.optional(v.array(v.object({
      title: v.string(),
      description: v.optional(v.string()),
      iconUrl: v.optional(v.string()),
      sortOrder: v.optional(v.number()),
    }))),

    // Pricing info (optional teaser)
    pricingNote: v.optional(v.string()),
    startingPrice: v.optional(v.number()),
    currency: v.optional(v.string()),

    // CTA overrides for the service page
    ctaText: v.optional(v.string()),
    ctaUrl: v.optional(v.string()),

    // Author / editor
    authorId: v.optional(v.id("users")),
    lastEditedBy: v.optional(v.id("users")),

    // SEO
    ...seoFields,
  })
    .index("by_slug", ["slug"])
    .index("by_status", ["status"])
    .index("by_category", ["categoryId"])
    .index("by_featured", ["isFeatured"])
    .index("by_published_at", ["publishedAt"])
    .searchIndex("search_title", {
      searchField: "title",
      filterFields: ["status", "categoryId"],
    })
    .searchIndex("search_description", {
      searchField: "description",
      filterFields: ["status"],
    }),

  // ═══════════════════════════════════════════
  // PROJECTS
  // ═══════════════════════════════════════════

  projects: defineTable({
    // Basic info
    title: v.string(),
    slug: v.string(),
    summary: v.string(),
    description: v.string(),
    excerpt: v.optional(v.string()),
    clientName: v.optional(v.string()),    // Public-facing client name
    clientId: v.optional(v.id("clients")), // Link to CRM client

    // Classification
    categoryId: v.optional(v.id("categories")),
    tagIds: v.optional(v.array(v.id("tags"))),
    serviceIds: v.optional(v.array(v.id("services"))), // Related services

    // Status & dates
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
    projectDuration: v.optional(v.string()), // e.g. "6 months"

    // Location
    location: v.optional(v.string()),
    ...addressFields,
    areaServed: v.optional(v.array(v.string())), // e.g. ["Nairobi", "Mombasa", "Kenya"]

    // Media
    coverImage: v.optional(v.string()),
    coverImageAlt: v.optional(v.string()),

    // Hero section
    ...heroFields,

    // Gallery
    gallery: v.optional(v.array(galleryItemValidator)),

    // FAQ
    faqs: v.optional(v.array(faqItemValidator)),

    // Useful links / backlinks
    usefulLinks: v.optional(v.array(usefulLinkValidator)),

    // Key project stats
    stats: v.optional(v.array(v.object({
      label: v.string(),
      value: v.string(),
      unit: v.optional(v.string()),
      sortOrder: v.optional(v.number()),
    }))),

    // Project value
    projectValue: v.optional(v.number()),
    currency: v.optional(v.string()),

    // Author / editor
    authorId: v.optional(v.id("users")),
    lastEditedBy: v.optional(v.id("users")),

    // SEO
    ...seoFields,
  })
    .index("by_slug", ["slug"])
    .index("by_status", ["status"])
    .index("by_project_status", ["projectStatus"])
    .index("by_category", ["categoryId"])
    .index("by_client", ["clientId"])
    .index("by_featured", ["isFeatured"])
    .index("by_published_at", ["publishedAt"])
    .index("by_start_date", ["projectStartDate"])
    .searchIndex("search_title", {
      searchField: "title",
      filterFields: ["status", "projectStatus", "categoryId"],
    })
    .searchIndex("search_description", {
      searchField: "description",
      filterFields: ["status"],
    }),

  // ═══════════════════════════════════════════
  // ARTICLES / BLOG
  // ═══════════════════════════════════════════

  articles: defineTable({
    // Basic info
    title: v.string(),
    slug: v.string(),
    summary: v.string(),
    description: v.string(),
    excerpt: v.optional(v.string()),
    readingTime: v.optional(v.number()),   // minutes

    // Classification
    categoryId: v.optional(v.id("categories")),
    tagIds: v.optional(v.array(v.id("tags"))),
    serviceIds: v.optional(v.array(v.id("services"))), // Related services
    projectIds: v.optional(v.array(v.id("projects"))), // Related projects

    // Status & dates
    status: v.union(
      v.literal("draft"),
      v.literal("published"),
      v.literal("archived")
    ),
    isFeatured: v.optional(v.boolean()),
    publishedAt: v.optional(v.number()),

    // Media
    coverImage: v.optional(v.string()),
    coverImageAlt: v.optional(v.string()),

    // Hero section
    ...heroFields,

    // Gallery
    gallery: v.optional(v.array(galleryItemValidator)),

    // Useful links / backlinks
    usefulLinks: v.optional(v.array(usefulLinkValidator)),

    // Author
    authorId: v.optional(v.id("users")),
    authorName: v.optional(v.string()),    // Byline override
    lastEditedBy: v.optional(v.id("users")),

    // SEO
    ...seoFields,
  })
    .index("by_slug", ["slug"])
    .index("by_status", ["status"])
    .index("by_category", ["categoryId"])
    .index("by_author", ["authorId"])
    .index("by_featured", ["isFeatured"])
    .index("by_published_at", ["publishedAt"])
    .searchIndex("search_title", {
      searchField: "title",
      filterFields: ["status", "categoryId"],
    })
    .searchIndex("search_description", {
      searchField: "description",
      filterFields: ["status"],
    }),

  // Article comments — linked to articles and users
  articleComments: defineTable({
    articleId: v.id("articles"),
    userId: v.optional(v.id("users")),   // null for anonymous comments
    authorName: v.string(),
    authorEmail: v.optional(v.string()),
    content: v.string(),
    status: v.union(
      v.literal("pending"),
      v.literal("approved"),
      v.literal("rejected")
    ),
  })
    .index("by_article", ["articleId"])
    .index("by_article_status", ["articleId", "status"])
    .index("by_user", ["userId"]),

  // Article reactions — one vote per user per article (like/dislike)
  articleReactions: defineTable({
    articleId: v.id("articles"),
    userId: v.optional(v.id("users")),   // null = anonymous fingerprint
    voterKey: v.optional(v.string()),    // anonymous fingerprint (localStorage id)
    type: v.union(v.literal("like"), v.literal("dislike")),
  })
    .index("by_article", ["articleId"])
    .index("by_article_user", ["articleId", "userId"])
    .index("by_article_voter", ["articleId", "voterKey"]),

  // ═══════════════════════════════════════════
  // CHAT / MESSAGING
  // ═══════════════════════════════════════════

  conversations: defineTable({
    type: v.union(v.literal("direct"), v.literal("support")),
    participants: v.array(v.id("users")),   // support convos: [userId] only
    subject: v.optional(v.string()),
    lastMessageAt: v.optional(v.number()),
    lastMessagePreview: v.optional(v.string()),
    createdBy: v.optional(v.id("users")),
  })
    .index("by_last_message", ["lastMessageAt"]),

  messages: defineTable({
    conversationId: v.id("conversations"),
    senderId: v.id("users"),
    body: v.string(),
    readBy: v.array(v.id("users")),
  })
    .index("by_conversation", ["conversationId"])
    .index("by_sender", ["senderId"]),

  notifications: defineTable({
    userId: v.id("users"),
    actorId: v.optional(v.id("users")),
    type: v.string(),                    // "message" | "system"
    title: v.string(),
    body: v.string(),
    link: v.optional(v.string()),
    read: v.boolean(),
  })
    .index("by_user", ["userId"])
    .index("by_user_unread", ["userId", "read"]),

  // ═══════════════════════════════════════════
  // TESTIMONIALS
  // ═══════════════════════════════════════════

  testimonials: defineTable({
    clientName: v.string(),
    clientId: v.optional(v.id("clients")),
    clientTitle: v.optional(v.string()),
    clientCompany: v.optional(v.string()),
    clientAvatarUrl: v.optional(v.string()),
    content: v.string(),
    rating: v.optional(v.number()),        // 1-5
    serviceId: v.optional(v.id("services")),
    projectId: v.optional(v.id("projects")),
    isPublished: v.optional(v.boolean()),
    isFeatured: v.optional(v.boolean()),
    publishedAt: v.optional(v.number()),
    sortOrder: v.optional(v.number()),
  })
    .index("by_client", ["clientId"])
    .index("by_service", ["serviceId"])
    .index("by_project", ["projectId"])
    .index("by_featured", ["isFeatured"])
    .index("by_published", ["isPublished"]),

  // ═══════════════════════════════════════════
  // TEAM MEMBERS
  // ═══════════════════════════════════════════

  teamMembers: defineTable({
    name: v.string(),
    slug: v.string(),
    jobTitle: v.string(),
    department: v.optional(v.string()),
    bio: v.optional(v.string()),
    profileImage: v.optional(v.string()),
    email: v.optional(v.string()),
    phone: v.optional(v.string()),
    linkedIn: v.optional(v.string()),
    sortOrder: v.optional(v.number()),
    isActive: v.optional(v.boolean()),
    isFeatured: v.optional(v.boolean()),
    userId: v.optional(v.id("users")),
  })
    .index("by_slug", ["slug"])
    .index("by_department", ["department"])
    .index("by_active", ["isActive"]),

  // ═══════════════════════════════════════════
  // CLIENTS (CRM)
  // ═══════════════════════════════════════════

  clients: defineTable({
    // Identity
    type: v.union(v.literal("individual"), v.literal("company")),
    name: v.string(),
    companyName: v.optional(v.string()),
    tradingName: v.optional(v.string()),
    registrationNumber: v.optional(v.string()),  // Business/VAT reg
    taxId: v.optional(v.string()),

    // Contact
    email: v.string(),
    phone: v.optional(v.string()),
    mobile: v.optional(v.string()),
    website: v.optional(v.string()),
    contactPerson: v.optional(v.string()), // Primary contact name
    contactPersonTitle: v.optional(v.string()),

    // Address
    ...addressFields,
    billingAddress: v.optional(v.object(addressFields)),
    siteAddress: v.optional(v.object(addressFields)),

    // Status
    status: v.union(
      v.literal("active"),
      v.literal("inactive"),
      v.literal("prospect"),
      v.literal("vip")
    ),
    source: v.optional(v.string()),        // How they found us
    tags: v.optional(v.array(v.string())),
    notes: v.optional(v.string()),
    avatarUrl: v.optional(v.string()),
    assignedTo: v.optional(v.id("users")),
    isPortfolioClient: v.optional(v.boolean()),  // Show on website?

    // Financials (computed totals for quick access)
    totalInvoiced: v.optional(v.number()),
    totalPaid: v.optional(v.number()),
    outstandingBalance: v.optional(v.number()),
    currency: v.optional(v.string()),
  })
    .index("by_email", ["email"])
    .index("by_status", ["status"])
    .index("by_type", ["type"])
    .index("by_assigned", ["assignedTo"])
    .searchIndex("search_name", {
      searchField: "name",
      filterFields: ["status", "type"],
    })
    .searchIndex("search_company", {
      searchField: "companyName",
      filterFields: ["status"],
    }),

  // ═══════════════════════════════════════════
  // QUOTATIONS / ESTIMATES
  // ═══════════════════════════════════════════

  quotations: defineTable({
    // Reference
    quoteNumber: v.string(),               // e.g. "QUO-2026-001"
    revision: v.optional(v.number()),      // revision increment

    // Relations
    clientId: v.id("clients"),
    projectId: v.optional(v.id("projects")),
    serviceIds: v.optional(v.array(v.id("services"))),
    invoiceId: v.optional(v.id("invoices")), // Set when converted to invoice

    // Status
    status: v.union(
      v.literal("draft"),
      v.literal("sent"),
      v.literal("accepted"),
      v.literal("declined"),
      v.literal("expired"),
      v.literal("converted")                // Converted to invoice
    ),

    // Dates
    quoteDate: v.number(),                 // Unix ms
    validUntil: v.optional(v.number()),
    sentAt: v.optional(v.number()),
    acceptedAt: v.optional(v.number()),
    declinedAt: v.optional(v.number()),

    // Content
    subject: v.string(),
    introText: v.optional(v.string()),
    termsAndConditions: v.optional(v.string()),
    notes: v.optional(v.string()),

    // Line items
    lineItems: v.array(lineItemValidator),

    // Totals
    subtotal: v.number(),
    totalDiscount: v.optional(v.number()),
    totalTax: v.optional(v.number()),
    total: v.number(),
    currency: v.optional(v.string()),

    // Signatures
    clientSignature: v.optional(signatureValidator),
    companySignature: v.optional(signatureValidator),

    // Attachments
    attachments: v.optional(v.array(v.object({
      name: v.string(),
      fileUrl: v.string(),
      fileType: v.optional(v.string()),
      uploadedAt: v.optional(v.number()),
    }))),

    createdBy: v.optional(v.id("users")),
    lastEditedBy: v.optional(v.id("users")),
  })
    .index("by_quote_number", ["quoteNumber"])
    .index("by_client", ["clientId"])
    .index("by_project", ["projectId"])
    .index("by_status", ["status"])
    .index("by_invoice", ["invoiceId"])
    .index("by_quote_date", ["quoteDate"])
    .searchIndex("search_subject", {
      searchField: "subject",
      filterFields: ["status", "clientId"],
    }),

  // ═══════════════════════════════════════════
  // INVOICES
  // ═══════════════════════════════════════════

  invoices: defineTable({
    // Reference
    invoiceNumber: v.string(),             // e.g. "INV-2026-001"

    // Relations
    clientId: v.id("clients"),
    projectId: v.optional(v.id("projects")),
    quotationId: v.optional(v.id("quotations")), // Source quotation
    serviceIds: v.optional(v.array(v.id("services"))),
    contractId: v.optional(v.id("contracts")),

    // Status
    status: v.union(
      v.literal("draft"),
      v.literal("sent"),
      v.literal("partial"),              // Partially paid
      v.literal("paid"),
      v.literal("overdue"),
      v.literal("cancelled"),
      v.literal("refunded"),
      v.literal("void")
    ),

    // Dates
    invoiceDate: v.number(),
    dueDate: v.optional(v.number()),
    sentAt: v.optional(v.number()),
    paidAt: v.optional(v.number()),       // Date fully settled

    // Content
    subject: v.string(),
    introText: v.optional(v.string()),
    paymentTerms: v.optional(v.string()),  // e.g. "Net 30"
    termsAndConditions: v.optional(v.string()),
    notes: v.optional(v.string()),
    footerText: v.optional(v.string()),

    // Line items
    lineItems: v.array(lineItemValidator),

    // Totals
    subtotal: v.number(),
    totalDiscount: v.optional(v.number()),
    totalTax: v.optional(v.number()),
    total: v.number(),
    amountPaid: v.optional(v.number()),   // Sum of linked payments
    amountDue: v.optional(v.number()),    // total - amountPaid
    currency: v.optional(v.string()),

    // Payment instructions
    bankName: v.optional(v.string()),
    accountName: v.optional(v.string()),
    accountNumber: v.optional(v.string()),
    routingNumber: v.optional(v.string()),
    swiftCode: v.optional(v.string()),
    paymentReference: v.optional(v.string()),
    paymentLink: v.optional(v.string()),  // Online payment gateway URL

    // Signatures
    clientSignature: v.optional(signatureValidator),
    companySignature: v.optional(signatureValidator),

    // Attachments
    attachments: v.optional(v.array(v.object({
      name: v.string(),
      fileUrl: v.string(),
      fileType: v.optional(v.string()),
      uploadedAt: v.optional(v.number()),
    }))),

    createdBy: v.optional(v.id("users")),
    lastEditedBy: v.optional(v.id("users")),
  })
    .index("by_invoice_number", ["invoiceNumber"])
    .index("by_client", ["clientId"])
    .index("by_project", ["projectId"])
    .index("by_quotation", ["quotationId"])
    .index("by_contract", ["contractId"])
    .index("by_status", ["status"])
    .index("by_invoice_date", ["invoiceDate"])
    .index("by_due_date", ["dueDate"])
    .index("by_client_and_status", ["clientId", "status"])
    .searchIndex("search_subject", {
      searchField: "subject",
      filterFields: ["status", "clientId"],
    }),

  // ═══════════════════════════════════════════
  // PAYMENTS (each payment event, links to invoice)
  // ═══════════════════════════════════════════

  payments: defineTable({
    // Relations
    invoiceId: v.id("invoices"),
    clientId: v.id("clients"),
    projectId: v.optional(v.id("projects")),
    receiptId: v.optional(v.id("receipts")), // Set when receipt is generated

    // Payment details
    paymentDate: v.number(),
    amount: v.number(),
    currency: v.optional(v.string()),
    method: v.union(
      v.literal("bank_transfer"),
      v.literal("cash"),
      v.literal("cheque"),
      v.literal("card"),
      v.literal("mobile_money"),
      v.literal("online"),
      v.literal("other")
    ),
    reference: v.optional(v.string()),     // Bank ref / cheque no
    transactionId: v.optional(v.string()), // Gateway transaction ID
    notes: v.optional(v.string()),

    // Status
    status: v.union(
      v.literal("pending"),
      v.literal("confirmed"),
      v.literal("failed"),
      v.literal("reversed")
    ),
    confirmedAt: v.optional(v.number()),
    confirmedBy: v.optional(v.id("users")),

    // Proof of payment
    proofUrl: v.optional(v.string()),

    recordedBy: v.optional(v.id("users")),
  })
    .index("by_invoice", ["invoiceId"])
    .index("by_client", ["clientId"])
    .index("by_project", ["projectId"])
    .index("by_receipt", ["receiptId"])
    .index("by_status", ["status"])
    .index("by_payment_date", ["paymentDate"])
    .index("by_method", ["method"]),

  // ═══════════════════════════════════════════
  // RECEIPTS (generated from confirmed payments)
  // ═══════════════════════════════════════════

  receipts: defineTable({
    // Reference
    receiptNumber: v.string(),             // e.g. "RCP-2026-001"

    // Relations
    paymentId: v.id("payments"),
    invoiceId: v.id("invoices"),
    clientId: v.id("clients"),
    projectId: v.optional(v.id("projects")),

    // Receipt details
    receiptDate: v.number(),
    amount: v.number(),
    currency: v.optional(v.string()),
    method: v.optional(v.string()),
    reference: v.optional(v.string()),

    // Content
    description: v.optional(v.string()),
    notes: v.optional(v.string()),

    // PDF / file
    pdfUrl: v.optional(v.string()),

    // Signatures
    issuedBy: v.optional(v.id("users")),
    issuedByName: v.optional(v.string()),
    companySignature: v.optional(signatureValidator),
  })
    .index("by_receipt_number", ["receiptNumber"])
    .index("by_payment", ["paymentId"])
    .index("by_invoice", ["invoiceId"])
    .index("by_client", ["clientId"])
    .index("by_project", ["projectId"])
    .index("by_receipt_date", ["receiptDate"]),

  // ═══════════════════════════════════════════
  // CONTRACTS
  // ═══════════════════════════════════════════

  contracts: defineTable({
    // Reference
    contractNumber: v.string(),            // e.g. "CON-2026-001"

    // Relations
    clientId: v.id("clients"),
    projectId: v.optional(v.id("projects")),
    quotationId: v.optional(v.id("quotations")),
    serviceIds: v.optional(v.array(v.id("services"))),

    // Contract type
    type: v.union(
      v.literal("construction"),
      v.literal("consultancy"),
      v.literal("supply"),
      v.literal("maintenance"),
      v.literal("nda"),
      v.literal("subcontractor"),
      v.literal("other")
    ),

    // Status
    status: v.union(
      v.literal("draft"),
      v.literal("sent"),
      v.literal("under_review"),
      v.literal("signed"),
      v.literal("active"),
      v.literal("completed"),
      v.literal("terminated"),
      v.literal("expired")
    ),

    // Dates
    contractDate: v.number(),
    startDate: v.optional(v.number()),
    endDate: v.optional(v.number()),
    sentAt: v.optional(v.number()),
    signedAt: v.optional(v.number()),

    // Content
    title: v.string(),
    scope: v.optional(v.string()),
    termsAndConditions: v.optional(v.string()),
    specialClauses: v.optional(v.string()),
    paymentSchedule: v.optional(v.string()),
    warrantyPeriod: v.optional(v.string()),
    notes: v.optional(v.string()),

    // Value
    contractValue: v.optional(v.number()),
    currency: v.optional(v.string()),

    // Signatures
    clientSignatures: v.optional(v.array(signatureValidator)),
    companySignatures: v.optional(v.array(signatureValidator)),
    witnessSignatures: v.optional(v.array(signatureValidator)),

    // Attachments
    attachments: v.optional(v.array(v.object({
      name: v.string(),
      fileUrl: v.string(),
      fileType: v.optional(v.string()),
      uploadedAt: v.optional(v.number()),
    }))),

    // PDF
    pdfUrl: v.optional(v.string()),

    createdBy: v.optional(v.id("users")),
    lastEditedBy: v.optional(v.id("users")),
  })
    .index("by_contract_number", ["contractNumber"])
    .index("by_client", ["clientId"])
    .index("by_project", ["projectId"])
    .index("by_quotation", ["quotationId"])
    .index("by_status", ["status"])
    .index("by_type", ["type"])
    .index("by_contract_date", ["contractDate"])
    .searchIndex("search_title", {
      searchField: "title",
      filterFields: ["status", "type", "clientId"],
    }),

  // ═══════════════════════════════════════════
  // ARCHITECTURAL DESIGNS
  // ═══════════════════════════════════════════

  architecturalDesigns: defineTable({
    // Reference
    designNumber: v.string(),              // e.g. "ARC-2026-001"
    title: v.string(),
    description: v.optional(v.string()),

    // Relations
    projectId: v.optional(v.id("projects")),
    clientId: v.optional(v.id("clients")),
    createdBy: v.optional(v.id("users")),
    assignedTo: v.optional(v.id("users")),

    // Design details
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
    version: v.optional(v.string()),       // e.g. "v1.2"
    revisionNumber: v.optional(v.number()),
    scale: v.optional(v.string()),         // e.g. "1:100"
    drawingStandard: v.optional(v.string()),

    // Status
    status: v.union(
      v.literal("draft"),
      v.literal("in_review"),
      v.literal("approved"),
      v.literal("rejected"),
      v.literal("superseded"),
      v.literal("archived")
    ),
    approvedAt: v.optional(v.number()),
    approvedBy: v.optional(v.id("users")),

    // Files
    files: v.optional(v.array(v.object({
      name: v.string(),
      fileUrl: v.string(),
      fileType: v.optional(v.string()),    // "pdf" | "dwg" | "rvt" | "jpg" etc.
      thumbnailUrl: v.optional(v.string()),
      fileSize: v.optional(v.number()),
      uploadedAt: v.optional(v.number()),
      uploadedBy: v.optional(v.id("users")),
      description: v.optional(v.string()),
    }))),

    // Tags & notes
    tags: v.optional(v.array(v.string())),
    notes: v.optional(v.string()),
    isPublic: v.optional(v.boolean()),     // Show in portfolio?
  })
    .index("by_design_number", ["designNumber"])
    .index("by_project", ["projectId"])
    .index("by_client", ["clientId"])
    .index("by_status", ["status"])
    .index("by_type", ["designType"])
    .index("by_assigned", ["assignedTo"])
    .searchIndex("search_title", {
      searchField: "title",
      filterFields: ["status", "designType", "projectId"],
    }),

  // ═══════════════════════════════════════════
  // FLOOR PLANS
  // ═══════════════════════════════════════════

  floorPlans: defineTable({
    // Reference
    planNumber: v.string(),                // e.g. "FLP-2026-001"
    title: v.string(),
    description: v.optional(v.string()),

    // Relations
    projectId: v.optional(v.id("projects")),
    clientId: v.optional(v.id("clients")),
    architecturalDesignId: v.optional(v.id("architecturalDesigns")),
    createdBy: v.optional(v.id("users")),
    assignedTo: v.optional(v.id("users")),

    // Plan details
    floorLevel: v.optional(v.string()),    // "Ground Floor", "1st Floor", etc.
    floorNumber: v.optional(v.number()),
    totalArea: v.optional(v.number()),     // in m²
    builtUpArea: v.optional(v.number()),
    numberOfRooms: v.optional(v.number()),
    numberOfBedrooms: v.optional(v.number()),
    numberOfBathrooms: v.optional(v.number()),
    numberOfUnits: v.optional(v.number()),
    scale: v.optional(v.string()),
    version: v.optional(v.string()),
    revisionNumber: v.optional(v.number()),

    // Status
    status: v.union(
      v.literal("draft"),
      v.literal("in_review"),
      v.literal("approved"),
      v.literal("rejected"),
      v.literal("superseded"),
      v.literal("archived")
    ),
    approvedAt: v.optional(v.number()),
    approvedBy: v.optional(v.id("users")),

    // Files
    files: v.optional(v.array(v.object({
      name: v.string(),
      fileUrl: v.string(),
      fileType: v.optional(v.string()),
      thumbnailUrl: v.optional(v.string()),
      fileSize: v.optional(v.number()),
      uploadedAt: v.optional(v.number()),
      uploadedBy: v.optional(v.id("users")),
      description: v.optional(v.string()),
    }))),

    // Room schedule (optional detail)
    rooms: v.optional(v.array(v.object({
      name: v.string(),
      area: v.optional(v.number()),
      width: v.optional(v.number()),
      length: v.optional(v.number()),
      height: v.optional(v.number()),
      notes: v.optional(v.string()),
    }))),

    tags: v.optional(v.array(v.string())),
    notes: v.optional(v.string()),
    isPublic: v.optional(v.boolean()),
  })
    .index("by_plan_number", ["planNumber"])
    .index("by_project", ["projectId"])
    .index("by_client", ["clientId"])
    .index("by_design", ["architecturalDesignId"])
    .index("by_status", ["status"])
    .index("by_floor_number", ["floorNumber"])
    .searchIndex("search_title", {
      searchField: "title",
      filterFields: ["status", "projectId"],
    }),

  // ═══════════════════════════════════════════
  // BILL OF QUANTITIES (BOQ)
  // ═══════════════════════════════════════════

  billOfQuantities: defineTable({
    // Reference
    boqNumber: v.string(),                 // e.g. "BOQ-2026-001"
    title: v.string(),
    description: v.optional(v.string()),
    version: v.optional(v.string()),
    revisionNumber: v.optional(v.number()),

    // Relations
    projectId: v.optional(v.id("projects")),
    clientId: v.optional(v.id("clients")),
    quotationId: v.optional(v.id("quotations")),
    contractId: v.optional(v.id("contracts")),
    architecturalDesignId: v.optional(v.id("architecturalDesigns")),
    createdBy: v.optional(v.id("users")),
    lastEditedBy: v.optional(v.id("users")),

    // Status
    status: v.union(
      v.literal("draft"),
      v.literal("in_review"),
      v.literal("approved"),
      v.literal("sent"),
      v.literal("accepted"),
      v.literal("superseded"),
      v.literal("archived")
    ),
    approvedAt: v.optional(v.number()),
    approvedBy: v.optional(v.id("users")),
    sentAt: v.optional(v.number()),

    // BOQ sections – each section has line items
    sections: v.array(v.object({
      sectionTitle: v.string(),
      sectionCode: v.optional(v.string()),
      description: v.optional(v.string()),
      sortOrder: v.optional(v.number()),
      items: v.array(v.object({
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
      })),
    })),

    // Totals
    subtotal: v.number(),
    contingency: v.optional(v.number()),   // amount
    contingencyRate: v.optional(v.number()),// percentage
    totalTax: v.optional(v.number()),
    grandTotal: v.number(),
    currency: v.optional(v.string()),

    // Notes
    preamble: v.optional(v.string()),
    notes: v.optional(v.string()),
    assumptions: v.optional(v.string()),

    // PDF / export
    pdfUrl: v.optional(v.string()),
    attachments: v.optional(v.array(v.object({
      name: v.string(),
      fileUrl: v.string(),
      fileType: v.optional(v.string()),
      uploadedAt: v.optional(v.number()),
    }))),
  })
    .index("by_boq_number", ["boqNumber"])
    .index("by_project", ["projectId"])
    .index("by_client", ["clientId"])
    .index("by_quotation", ["quotationId"])
    .index("by_contract", ["contractId"])
    .index("by_status", ["status"])
    .searchIndex("search_title", {
      searchField: "title",
      filterFields: ["status", "projectId"],
    }),

  // ═══════════════════════════════════════════
  // GENERAL DOCUMENTS (Permits, Reports, Specifications, etc.)
  // ═══════════════════════════════════════════

  documents: defineTable({
    // Reference
    documentNumber: v.optional(v.string()),
    title: v.string(),
    description: v.optional(v.string()),

    // Relations
    projectId: v.optional(v.id("projects")),
    clientId: v.optional(v.id("clients")),
    createdBy: v.optional(v.id("users")),
    assignedTo: v.optional(v.id("users")),

    // Classification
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

    status: v.union(
      v.literal("draft"),
      v.literal("active"),
      v.literal("expired"),
      v.literal("archived")
    ),

    // Dates
    documentDate: v.optional(v.number()),
    expiryDate: v.optional(v.number()),
    issuedBy: v.optional(v.string()),      // Issuing authority / person

    // Files
    files: v.optional(v.array(v.object({
      name: v.string(),
      fileUrl: v.string(),
      fileType: v.optional(v.string()),
      fileSize: v.optional(v.number()),
      uploadedAt: v.optional(v.number()),
      uploadedBy: v.optional(v.id("users")),
    }))),

    tags: v.optional(v.array(v.string())),
    notes: v.optional(v.string()),
    version: v.optional(v.string()),
    isConfidential: v.optional(v.boolean()),
  })
    .index("by_project", ["projectId"])
    .index("by_client", ["clientId"])
    .index("by_type", ["type"])
    .index("by_status", ["status"])
    .index("by_document_date", ["documentDate"])
    .index("by_expiry", ["expiryDate"])
    .searchIndex("search_title", {
      searchField: "title",
      filterFields: ["type", "status", "projectId"],
    }),

  // ═══════════════════════════════════════════
  // SITE SETTINGS (singleton)
  // ═══════════════════════════════════════════

  siteSettings: defineTable({
    key: v.string(),                       // e.g. "global", "homepage", "contact"
    // Company info
    siteName: v.optional(v.string()),
    siteTagline: v.optional(v.string()),
    siteDescription: v.optional(v.string()),
    logoUrl: v.optional(v.string()),
    faviconUrl: v.optional(v.string()),
    // Contact
    email: v.optional(v.string()),
    phone: v.optional(v.string()),
    whatsapp: v.optional(v.string()),
    address: v.optional(v.string()),
    mapEmbedUrl: v.optional(v.string()),
    // Social
    facebook: v.optional(v.string()),
    instagram: v.optional(v.string()),
    twitter: v.optional(v.string()),
    linkedin: v.optional(v.string()),
    youtube: v.optional(v.string()),
    tiktok: v.optional(v.string()),
    // Global SEO defaults
    defaultMetaTitle: v.optional(v.string()),
    defaultMetaDescription: v.optional(v.string()),
    defaultMetaImage: v.optional(v.string()),
    defaultKeywords: v.optional(v.array(v.string())),
    googleAnalyticsId: v.optional(v.string()),
    googleTagManagerId: v.optional(v.string()),
    googleSiteVerification: v.optional(v.string()),
    // Business info
    businessRegistration: v.optional(v.string()),
    taxId: v.optional(v.string()),
    licenseNumber: v.optional(v.string()),
    // Invoice / quote defaults
    defaultCurrency: v.optional(v.string()),
    defaultPaymentTerms: v.optional(v.string()),
    defaultTaxRate: v.optional(v.number()),
    invoicePrefix: v.optional(v.string()),
    quotePrefix: v.optional(v.string()),
    receiptPrefix: v.optional(v.string()),
    contractPrefix: v.optional(v.string()),
    boqPrefix: v.optional(v.string()),
    nextInvoiceNumber: v.optional(v.number()),
    nextQuoteNumber: v.optional(v.number()),
    nextReceiptNumber: v.optional(v.number()),
    nextContractNumber: v.optional(v.number()),
    nextBoqNumber: v.optional(v.number()),
  })
    .index("by_key", ["key"]),

  // ═══════════════════════════════════════════
  // MEDIA LIBRARY (centralised file storage tracking)
  // ═══════════════════════════════════════════

  mediaLibrary: defineTable({
    storageId: v.string(),                 // Convex _storage id
    url: v.optional(v.string()),           // Resolved signed URL cache
    originalName: v.string(),
    mimeType: v.optional(v.string()),
    fileSize: v.optional(v.number()),
    width: v.optional(v.number()),
    height: v.optional(v.number()),
    duration: v.optional(v.number()),      // For video/audio in seconds
    altText: v.optional(v.string()),
    caption: v.optional(v.string()),
    folder: v.optional(v.string()),        // e.g. "projects", "services"
    tags: v.optional(v.array(v.string())),
    uploadedBy: v.optional(v.id("users")),
  })
    .index("by_storage_id", ["storageId"])
    .index("by_folder", ["folder"])
    .index("by_uploaded_by", ["uploadedBy"])
    .searchIndex("search_name", {
      searchField: "originalName",
      filterFields: ["folder"],
    }),

  // ═══════════════════════════════════════════
  // LEADS / CONTACT FORM SUBMISSIONS
  // ═══════════════════════════════════════════

  leads: defineTable({
    name: v.string(),
    email: v.string(),
    phone: v.optional(v.string()),
    company: v.optional(v.string()),
    subject: v.optional(v.string()),
    message: v.string(),
    serviceId: v.optional(v.id("services")),
    projectId: v.optional(v.id("projects")),
    source: v.optional(v.string()),        // "contact_form" | "quotation_request" | etc.
    status: v.union(
      v.literal("new"),
      v.literal("contacted"),
      v.literal("qualified"),
      v.literal("converted"),
      v.literal("lost"),
      v.literal("spam")
    ),
    assignedTo: v.optional(v.id("users")),
    clientId: v.optional(v.id("clients")), // Set when converted to client
    notes: v.optional(v.string()),
    ipAddress: v.optional(v.string()),
    utmSource: v.optional(v.string()),
    utmMedium: v.optional(v.string()),
    utmCampaign: v.optional(v.string()),
  })
    .index("by_email", ["email"])
    .index("by_status", ["status"])
    .index("by_service", ["serviceId"])
    .index("by_assigned", ["assignedTo"])
    .index("by_client", ["clientId"])
    .searchIndex("search_name", {
      searchField: "name",
      filterFields: ["status"],
    }),

  // ═══════════════════════════════════════════
  // TASKS (project/admin task management)
  // ═══════════════════════════════════════════

  tasks: defineTable({
    text: v.string(),
    isCompleted: v.boolean(),
    projectId: v.optional(v.id("projects")),
    assignedTo: v.optional(v.id("users")),
    dueDate: v.optional(v.number()),
    priority: v.optional(
      v.union(
        v.literal("low"),
        v.literal("medium"),
        v.literal("high"),
        v.literal("urgent")
      )
    ),
    notes: v.optional(v.string()),
  })
    .index("by_completion", ["isCompleted"])
    .index("by_project", ["projectId"])
    .index("by_assigned", ["assignedTo"])
    .index("by_due_date", ["dueDate"]),

  // ═══════════════════════════════════════════
  // AUDIT LOG
  // ═══════════════════════════════════════════

  auditLog: defineTable({
    userId: v.optional(v.id("users")),
    action: v.string(),                    // "create" | "update" | "delete" | "view"
    tableName: v.string(),
    documentId: v.optional(v.string()),
    changes: v.optional(v.string()),       // JSON diff as string
    metadata: v.optional(v.string()),      // JSON
    ipAddress: v.optional(v.string()),
    userAgent: v.optional(v.string()),
  })
    .index("by_user", ["userId"])
    .index("by_table", ["tableName"])
    .index("by_action", ["action"]),

});
