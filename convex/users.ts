// convex/users.ts
import {
  env,
  action,
  internalAction,
  internalMutation,
  internalQuery,
  mutation,
  query,
  QueryCtx,
} from "./_generated/server";
import { internal } from "./_generated/api";
import { Id } from "./_generated/dataModel";
import { UserJSON } from "@clerk/backend";
import { v, Validator, ConvexError } from "convex/values";

// ─── Queries ───────────────────────────────────────────────

// Get current logged-in user (for client)
export const current = query({
  args: {},
  handler: async (ctx) => {
    return await getCurrentUser(ctx);
  },
});

// Internal query to lookup user by tokenIdentifier without requiring auth
export const getInternalUserByToken = internalQuery({
  args: { tokenIdentifier: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("users")
      .withIndex("by_token", (q) => q.eq("tokenIdentifier", args.tokenIdentifier))
      .unique();
  },
});

// ─── Webhook Mutations ─────────────────────────────────────

export const upsertFromClerk = internalMutation({
  args: { data: v.any() as Validator<UserJSON> },
  async handler(ctx, { data }) {
    const baseUrl = env.CLERK_FRONTEND_API_URL.replace(/\/$/, "");
    const id: Id<"users"> = await ctx.runMutation(
      internal.users.upsertUser,
      {
        tokenIdentifier: `${baseUrl}|${data.id}`,
        ...attributesFromClerkUser(data),
      }
    );
    return id;
  },
});

export const deleteFromClerk = internalMutation({
  args: { clerkUserId: v.string() },
  async handler(ctx, { clerkUserId }) {
    const baseUrl = env.CLERK_FRONTEND_API_URL.replace(/\/$/, "");
    const user = await userByTokenIdentifier(
      ctx,
      `${baseUrl}|${clerkUserId}`
    );
    if (user !== null) {
      await ctx.db.delete("users", user._id);
    } else {
      console.warn(`No user found for Clerk ID: ${clerkUserId}`);
    }
  },
});

// ─── Shared upsert (used by webhook, sign-in sync, cron) ───

export const upsertUser = internalMutation({
  args: {
    tokenIdentifier: v.string(),
    name: v.string(),
    email: v.string(),
    profileImage: v.optional(v.string()),
    mobile: v.optional(v.string()),
    role: v.optional(v.union(v.literal("admin"), v.literal("user"))),
  },
  handler: async (ctx, args): Promise<Id<"users">> => {
    const existing = await userByTokenIdentifier(ctx, args.tokenIdentifier);
    const doc = {
      name: args.name,
      email: args.email,
      role: args.role ?? existing?.role ?? ("user" as const),
      tokenIdentifier: args.tokenIdentifier,
      ...(args.profileImage ? { profileImage: args.profileImage } : {}),
      ...(args.mobile ? { mobile: args.mobile } : {}),
      // Preserve admin-managed image upload + SEO metadata across syncs
      ...(existing?.profileImageId
        ? { profileImageId: existing.profileImageId }
        : {}),
      ...(existing?.imageTitle ? { imageTitle: existing.imageTitle } : {}),
      ...(existing?.imageAlt ? { imageAlt: existing.imageAlt } : {}),
      ...(existing?.imageCaption
        ? { imageCaption: existing.imageCaption }
        : {}),
      isActive: true,
    };
    if (existing === null) {
      return await ctx.db.insert("users", doc);
    }
    // replace (not patch) so fields removed in Clerk are removed here too
    await ctx.db.replace("users", existing._id, doc);
    return existing._id;
  },
});

// ─── Sign-in sync: pull fresh profile/role from Clerk API ──

export const sync = action({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new ConvexError("Not authenticated");

    const clerkUserId = identity.tokenIdentifier.split("|").pop();
    if (!clerkUserId) {
      throw new ConvexError("Could not determine Clerk user ID");
    }

    const data = await fetchClerkUser(clerkUserId);
    const id: Id<"users"> = await ctx.runMutation(internal.users.upsertUser, {
      tokenIdentifier: identity.tokenIdentifier,
      ...attributesFromClerkUser(data),
    });
    return id;
  },
});

// ─── Cron sync: reconcile every Clerk user ─────────────────

export const syncAllFromClerk = internalAction({
  args: {},
  handler: async (ctx) => {
    let offset = 0;
    let synced = 0;
    const baseUrl = env.CLERK_FRONTEND_API_URL.replace(/\/$/, "");
    for (;;) {
      const res = await fetch(
        `https://api.clerk.com/v1/users?limit=100&offset=${offset}`,
        { headers: clerkAuthHeaders() }
      );
      if (!res.ok) {
        throw new ConvexError(`Clerk API error ${res.status}`);
      }
      const users = (await res.json()) as UserJSON[];
      if (users.length === 0) break;

      for (const data of users) {
        await ctx.runMutation(internal.users.upsertUser, {
          tokenIdentifier: `${baseUrl}|${data.id}`,
          ...attributesFromClerkUser(data),
        });
        synced++;
      }

      if (users.length < 100) break;
      offset += users.length;
    }
    return synced;
  },
});

// ─── Admin CRUD ────────────────────────────────────────────

export const list = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    const users = await ctx.db.query("users").order("desc").take(1000);
    return await Promise.all(
      users.map(async (user) => ({
        ...user,
        profileImageUrl: user.profileImageId
          ? await ctx.storage.getUrl(user.profileImageId as Id<"_storage">)
          : (user.profileImage ?? null),
      }))
    );
  },
});

export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    return await ctx.storage.generateUploadUrl();
  },
});

const imageArgs = {
  profileImage: v.optional(v.string()),
  profileImageId: v.optional(v.string()),
  imageTitle: v.optional(v.string()),
  imageAlt: v.optional(v.string()),
  imageCaption: v.optional(v.string()),
};

// Admin creates a user → provision in Clerk, then store in Convex.
// Fully synchronized with Clerk backend API.
export const create = action({
  args: {
    name: v.string(),
    email: v.string(),
    mobile: v.optional(v.string()),
    password: v.optional(v.string()),
    role: v.union(v.literal("admin"), v.literal("user")),
    ...imageArgs,
  },
  handler: async (ctx, args): Promise<Id<"users">> => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new ConvexError("Not authenticated");

    // Verify caller has admin privileges
    const caller = await ctx.runQuery(internal.users.getInternalUserByToken, {
      tokenIdentifier: identity.tokenIdentifier,
    });
    if (!caller || caller.role !== "admin") {
      throw new ConvexError("Admin access required to create users");
    }

    // Provision user in Clerk via backend API
    const clerkUser = await createClerkUser(args);

    const baseUrl = env.CLERK_FRONTEND_API_URL.replace(/\/$/, "");
    const tokenIdentifier = `${baseUrl}|${clerkUser.id}`;

    // Store user in Convex DB with full metadata
    return await ctx.runMutation(internal.users.insertUser, {
      tokenIdentifier,
      name: args.name,
      email: args.email,
      mobile: args.mobile,
      role: args.role,
      profileImage: clerkUser.image_url ?? args.profileImage,
      profileImageId: args.profileImageId,
      imageTitle: args.imageTitle,
      imageAlt: args.imageAlt,
      imageCaption: args.imageCaption,
    });
  },
});

export const insertUser = internalMutation({
  args: {
    tokenIdentifier: v.string(),
    name: v.string(),
    email: v.string(),
    mobile: v.optional(v.string()),
    role: v.union(v.literal("admin"), v.literal("user")),
    profileImage: v.optional(v.string()),
    profileImageId: v.optional(v.string()),
    imageTitle: v.optional(v.string()),
    imageAlt: v.optional(v.string()),
    imageCaption: v.optional(v.string()),
  },
  handler: async (ctx, args): Promise<Id<"users">> => {
    // Check if user already exists by tokenIdentifier (e.g. created by webhook)
    const existing = await ctx.db
      .query("users")
      .withIndex("by_token", (q) => q.eq("tokenIdentifier", args.tokenIdentifier))
      .unique();

    if (existing) {
      await ctx.db.patch(existing._id, {
        name: args.name,
        email: args.email,
        role: args.role,
        mobile: args.mobile,
        profileImage: args.profileImage ?? existing.profileImage,
        profileImageId: args.profileImageId ?? existing.profileImageId,
        imageTitle: args.imageTitle ?? existing.imageTitle,
        imageAlt: args.imageAlt ?? existing.imageAlt,
        imageCaption: args.imageCaption ?? existing.imageCaption,
        isActive: true,
      });
      return existing._id;
    }

    // Check if user exists by email to prevent duplicate accounts
    const existingByEmail = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", args.email))
      .unique();

    if (existingByEmail) {
      await ctx.db.patch(existingByEmail._id, {
        tokenIdentifier: args.tokenIdentifier,
        name: args.name,
        role: args.role,
        mobile: args.mobile,
        profileImage: args.profileImage ?? existingByEmail.profileImage,
        profileImageId: args.profileImageId ?? existingByEmail.profileImageId,
        imageTitle: args.imageTitle ?? existingByEmail.imageTitle,
        imageAlt: args.imageAlt ?? existingByEmail.imageAlt,
        imageCaption: args.imageCaption ?? existingByEmail.imageCaption,
        isActive: true,
      });
      return existingByEmail._id;
    }

    return await ctx.db.insert("users", {
      ...args,
      isActive: true,
    });
  },
});

export const update = mutation({
  args: {
    id: v.id("users"),
    name: v.optional(v.string()),
    email: v.optional(v.string()),
    mobile: v.optional(v.string()),
    role: v.optional(v.union(v.literal("admin"), v.literal("user"))),
    ...imageArgs,
  },
  handler: async (ctx, args): Promise<Id<"users">> => {
    await requireAdmin(ctx);
    const { id, ...fields } = args;

    const existing = await ctx.db.get(id);
    if (!existing) {
      throw new ConvexError("User not found");
    }

    const patch: {
      name?: string;
      email?: string;
      mobile?: string;
      role?: "admin" | "user";
      profileImage?: string;
      profileImageId?: string;
      imageTitle?: string;
      imageAlt?: string;
      imageCaption?: string;
    } = {};
    if (fields.name !== undefined) patch.name = fields.name;
    if (fields.email !== undefined) patch.email = fields.email;
    if (fields.mobile !== undefined) patch.mobile = fields.mobile;
    if (fields.role !== undefined) patch.role = fields.role;
    if (fields.profileImage !== undefined) {
      patch.profileImage = fields.profileImage;
    }
    if (fields.profileImageId !== undefined) {
      patch.profileImageId = fields.profileImageId;
    }
    if (fields.imageTitle !== undefined) patch.imageTitle = fields.imageTitle;
    if (fields.imageAlt !== undefined) patch.imageAlt = fields.imageAlt;
    if (fields.imageCaption !== undefined) {
      patch.imageCaption = fields.imageCaption;
    }
    await ctx.db.patch("users", id, patch);

    // Sync updates to Clerk in background if user has a Clerk subject ID
    const clerkUserId = existing.tokenIdentifier.split("|").pop();
    if (clerkUserId && clerkUserId.startsWith("user_")) {
      await ctx.scheduler.runAfter(0, internal.users.syncUpdateToClerk, {
        clerkUserId,
        name: fields.name,
        role: fields.role,
        mobile: fields.mobile,
      });
    }

    return id;
  },
});

export const remove = mutation({
  args: { id: v.id("users") },
  handler: async (ctx, { id }) => {
    await requireAdmin(ctx);
    const user = await ctx.db.get(id);
    if (!user) return;

    await ctx.db.delete("users", id);

    // Sync deletion to Clerk in background
    const clerkUserId = user.tokenIdentifier.split("|").pop();
    if (clerkUserId && clerkUserId.startsWith("user_")) {
      await ctx.scheduler.runAfter(0, internal.users.syncDeleteToClerk, {
        clerkUserId,
      });
    }
  },
});

// ─── Background Clerk Sync Actions ──────────────────────────

export const syncUpdateToClerk = internalAction({
  args: {
    clerkUserId: v.string(),
    name: v.optional(v.string()),
    role: v.optional(v.union(v.literal("admin"), v.literal("user"))),
    mobile: v.optional(v.string()),
  },
  handler: async (_ctx, args) => {
    try {
      await updateClerkUser(args.clerkUserId, {
        name: args.name,
        role: args.role,
        mobile: args.mobile,
      });
    } catch (err) {
      console.error(
        `Failed to sync update to Clerk for user ${args.clerkUserId}:`,
        err
      );
    }
  },
});

export const syncDeleteToClerk = internalAction({
  args: {
    clerkUserId: v.string(),
  },
  handler: async (_ctx, args) => {
    try {
      await deleteClerkUser(args.clerkUserId);
    } catch (err) {
      console.error(
        `Failed to sync delete to Clerk for user ${args.clerkUserId}:`,
        err
      );
    }
  },
});

// ─── Client-side store mutation (called on login) ──────────

export const store = mutation({
  args: {
    name: v.optional(v.string()),
    email: v.optional(v.string()),
    profileImage: v.optional(v.string()),
    mobile: v.optional(v.string()),
  },
  handler: async (ctx, args): Promise<Id<"users">> => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new ConvexError("Not authenticated");

    const nameParts = [identity.givenName, identity.familyName]
      .filter(Boolean)
      .join(" ");
    const name = identity.name ?? args.name ?? (nameParts || undefined);
    const email = identity.email ?? args.email;
    const profileImage = identity.pictureUrl ?? args.profileImage;
    const mobile = identity.phoneNumber ?? args.mobile;
    const roleClaim = (identity as unknown as Record<string, unknown>).role;
    const role =
      roleClaim === "admin" || roleClaim === "user" ? roleClaim : undefined;

    const existing = await ctx.db
      .query("users")
      .withIndex("by_token", (q) =>
        q.eq("tokenIdentifier", identity.tokenIdentifier)
      )
      .unique();

    if (existing !== null) {
      // Update if any fields changed
      const patch: {
        name?: string;
        email?: string;
        profileImage?: string;
        mobile?: string;
        role?: "admin" | "user";
        lastLoginAt?: number;
      } = {
        lastLoginAt: Date.now(),
      };
      if (name && existing.name !== name) patch.name = name;
      if (email && existing.email !== email) patch.email = email;
      if (profileImage && existing.profileImage !== profileImage) {
        patch.profileImage = profileImage;
      }
      if (mobile && existing.mobile !== mobile) patch.mobile = mobile;
      if (role && existing.role !== role) patch.role = role;
      await ctx.db.patch("users", existing._id, patch);
      return existing._id;
    }

    // New user — insert with default role
    return await ctx.db.insert("users", {
      name: name ?? "Anonymous",
      email: email ?? "",
      ...(profileImage ? { profileImage } : {}),
      ...(mobile ? { mobile } : {}),
      role: role ?? "user",
      tokenIdentifier: identity.tokenIdentifier,
      isActive: true,
      lastLoginAt: Date.now(),
    });
  },
});

// ─── Clerk API helpers ─────────────────────────────────────

function clerkAuthHeaders() {
  if (!env.CLERK_SECRET_KEY) {
    throw new ConvexError("CLERK_SECRET_KEY is not configured");
  }
  return {
    Authorization: `Bearer ${env.CLERK_SECRET_KEY}`,
    "Content-Type": "application/json",
  };
}

async function fetchClerkUser(clerkUserId: string): Promise<UserJSON> {
  const res = await fetch(`https://api.clerk.com/v1/users/${clerkUserId}`, {
    headers: clerkAuthHeaders(),
  });
  if (!res.ok) {
    throw new ConvexError(`Clerk API error ${res.status}`);
  }
  return (await res.json()) as UserJSON;
}

// Provision a new user in Clerk via the Backend API.
// Creates email, name, role in public_metadata, and password if provided.
async function createClerkUser(args: {
  name: string;
  email: string;
  mobile?: string;
  password?: string;
  role: "admin" | "user";
}): Promise<UserJSON> {
  const nameParts = args.name.trim().split(/\s+/);
  const firstName = nameParts[0] ?? "";
  const lastName = nameParts.slice(1).join(" ") || undefined;

  const payload: Record<string, unknown> = {
    email_address: [args.email.trim().toLowerCase()],
    ...(firstName ? { first_name: firstName } : {}),
    ...(lastName ? { last_name: lastName } : {}),
    public_metadata: { role: args.role },
    ...(args.password?.trim()
      ? { password: args.password.trim() }
      : { skip_password_requirement: true }),
  };

  if (args.mobile?.trim()) {
    const cleanMobile = args.mobile.trim().replace(/\s+/g, "");
    if (cleanMobile.startsWith("+")) {
      payload.phone_number = [cleanMobile];
    }
  }

  let res = await fetch("https://api.clerk.com/v1/users", {
    method: "POST",
    headers: clerkAuthHeaders(),
    body: JSON.stringify(payload),
  });

  // If failed because phone_number is invalid or disabled in Clerk, retry without phone_number
  if (!res.ok && payload.phone_number) {
    const errorBody = (await res.json().catch(() => null)) as {
      errors?: { meta?: { param_name?: string }; message?: string; long_message?: string }[];
    } | null;
    const isPhoneError = errorBody?.errors?.some(
      (e) =>
        e.meta?.param_name === "phone_number" ||
        e.message?.toLowerCase().includes("phone") ||
        e.long_message?.toLowerCase().includes("phone")
    );
    if (isPhoneError) {
      delete payload.phone_number;
      res = await fetch("https://api.clerk.com/v1/users", {
        method: "POST",
        headers: clerkAuthHeaders(),
        body: JSON.stringify(payload),
      });
    } else {
      const detail =
        errorBody?.errors?.[0]?.long_message ||
        errorBody?.errors?.[0]?.message ||
        `HTTP ${res.status}`;
      throw new ConvexError(`Clerk could not create user: ${detail}`);
    }
  }

  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as {
      errors?: { message?: string; long_message?: string }[];
    } | null;
    const detail =
      body?.errors?.[0]?.long_message || body?.errors?.[0]?.message;
    throw new ConvexError(
      `Clerk could not create the user${detail ? `: ${detail}` : ` (HTTP ${res.status})`}`
    );
  }

  return (await res.json()) as UserJSON;
}

async function updateClerkUser(
  clerkUserId: string,
  args: {
    name?: string;
    role?: "admin" | "user";
    mobile?: string;
  }
) {
  const body: Record<string, unknown> = {};
  if (args.name !== undefined) {
    const nameParts = args.name.trim().split(/\s+/);
    body.first_name = nameParts[0] ?? "";
    body.last_name = nameParts.slice(1).join(" ") || "";
  }
  if (args.role !== undefined) {
    body.public_metadata = { role: args.role };
  }

  const res = await fetch(`https://api.clerk.com/v1/users/${clerkUserId}`, {
    method: "PATCH",
    headers: clerkAuthHeaders(),
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => null)) as {
      errors?: { message?: string; long_message?: string }[];
    } | null;
    const detail =
      data?.errors?.[0]?.long_message || data?.errors?.[0]?.message;
    throw new ConvexError(`Clerk update error: ${detail ?? res.status}`);
  }
}

async function deleteClerkUser(clerkUserId: string) {
  const res = await fetch(`https://api.clerk.com/v1/users/${clerkUserId}`, {
    method: "DELETE",
    headers: clerkAuthHeaders(),
  });
  if (!res.ok && res.status !== 404) {
    const data = (await res.json().catch(() => null)) as {
      errors?: { message?: string; long_message?: string }[];
    } | null;
    const detail =
      data?.errors?.[0]?.long_message || data?.errors?.[0]?.message;
    throw new ConvexError(`Clerk delete error: ${detail ?? res.status}`);
  }
}

function attributesFromClerkUser(data: UserJSON) {
  const fullName =
    [data.first_name, data.last_name].filter(Boolean).join(" ").trim() ||
    data.username ||
    "Anonymous";
  const primaryEmail =
    data.email_addresses.find((e) => e.id === data.primary_email_address_id)
      ?.email_address ??
    data.email_addresses[0]?.email_address ??
    "";
  const primaryPhone =
    data.phone_numbers?.find((p) => p.id === data.primary_phone_number_id)
      ?.phone_number ?? data.phone_numbers?.[0]?.phone_number;
  const clerkRole = data.public_metadata?.role ?? data.unsafe_metadata?.role;
  const role: "admin" | "user" | undefined =
    clerkRole === "admin" || clerkRole === "user" ? clerkRole : undefined;

  return {
    name: fullName,
    email: primaryEmail,
    profileImage: data.image_url ?? undefined,
    mobile: primaryPhone ?? undefined,
    role,
  };
}

// ─── Helpers ───────────────────────────────────────────────

export async function getCurrentUser(ctx: QueryCtx) {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) return null;
  return await ctx.db
    .query("users")
    .withIndex("by_token", (q) =>
      q.eq("tokenIdentifier", identity.tokenIdentifier)
    )
    .unique();
}

export async function getCurrentUserOrThrow(ctx: QueryCtx) {
  const user = await getCurrentUser(ctx);
  if (!user) throw new ConvexError("User not found");
  return user;
}

export async function requireAdmin(ctx: QueryCtx) {
  const user = await getCurrentUserOrThrow(ctx);
  if (user.role !== "admin") {
    throw new ConvexError("Admin access required");
  }
  return user;
}

export async function userByTokenIdentifier(ctx: QueryCtx, tokenIdentifier: string) {
  return await ctx.db
    .query("users")
    .withIndex("by_token", (q) => q.eq("tokenIdentifier", tokenIdentifier))
    .unique();
}
