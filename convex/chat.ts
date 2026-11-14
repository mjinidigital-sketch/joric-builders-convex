// convex/chat.ts — conversations, messages, notifications
import { mutation, query } from "./_generated/server";
import { v, ConvexError } from "convex/values";
import type { Doc, Id } from "./_generated/dataModel";
import { getCurrentUser, getCurrentUserOrThrow } from "./users";
import type { MutationCtx, QueryCtx } from "./_generated/server";

const MAX_BODY = 4000;

async function getAdmins(ctx: MutationCtx) {
  return await ctx.db
    .query("users")
    .withIndex("by_role", (q) => q.eq("role", "admin"))
    .take(20);
}

async function notify(
  ctx: MutationCtx,
  userId: Id<"users">,
  actorId: Id<"users"> | undefined,
  title: string,
  body: string,
  link?: string
) {
  await ctx.db.insert("notifications", {
    userId,
    actorId,
    type: "message",
    title,
    body: body.slice(0, 140),
    link,
    read: false,
  });
}

async function userMap(ctx: QueryCtx, ids: Id<"users">[]) {
  const map = new Map<string, Doc<"users"> | null>();
  for (const id of ids) {
    if (!map.has(id)) map.set(id, await ctx.db.get(id));
  }
  return map;
}

function publicUser(u: Doc<"users"> | null | undefined) {
  if (!u) return null;
  return {
    _id: u._id,
    name: u.name,
    email: u.email,
    role: u.role,
    profileImage: u.profileImage,
    profileImageId: u.profileImageId,
  };
}

// ── Conversation helpers ─────────────────────────────────

async function findDirect(
  ctx: MutationCtx,
  a: Id<"users">,
  b: Id<"users">
): Promise<Doc<"conversations"> | null> {
  const convos = await ctx.db.query("conversations").collect();
  return (
    convos.find(
      (c: Doc<"conversations">) =>
        c.type === "direct" &&
        c.participants.length === 2 &&
        c.participants.includes(a) &&
        c.participants.includes(b)
    ) ?? null
  );
}

async function findSupport(ctx: MutationCtx, userId: Id<"users">) {
  const convos = await ctx.db.query("conversations").collect();
  return (
    convos.find(
      (c: Doc<"conversations">) =>
        c.type === "support" && c.participants.includes(userId)
    ) ?? null
  );
}

// ── Queries ──────────────────────────────────────────────

export const myConversations = query({
  args: {},
  handler: async (ctx) => {
    const me = await getCurrentUser(ctx);
    if (!me) return [];

    const all = await ctx.db.query("conversations").collect();
    const mine = all.filter((c) => c.participants.includes(me._id));
    mine.sort((a, b) => (b.lastMessageAt ?? 0) - (a.lastMessageAt ?? 0));

    const userIds = new Set<Id<"users">>();
    for (const c of mine) for (const p of c.participants) userIds.add(p);
    const users = await userMap(ctx, [...userIds]);

    const result = [];
    for (const c of mine) {
      const msgs = await ctx.db
        .query("messages")
        .withIndex("by_conversation", (q) => q.eq("conversationId", c._id))
        .order("desc")
        .take(100);

      const unread = msgs.filter(
        (m) => m.senderId !== me._id && !m.readBy.includes(me._id)
      ).length;
      const last = msgs[0];
      const otherId =
        c.type === "support"
          ? undefined
          : c.participants.find((p) => p !== me._id);
      const other = otherId ? users.get(otherId) : null;

      result.push({
        _id: c._id,
        type: c.type,
        subject: c.subject,
        lastMessageAt: c.lastMessageAt,
        lastMessagePreview: c.lastMessagePreview ?? last?.body.slice(0, 80),
        unread,
        otherUser: publicUser(other ?? null),
        isSupport: c.type === "support",
      });
    }
    return result;
  },
});

export const adminConversations = query({
  args: {},
  handler: async (ctx) => {
    const me = await getCurrentUserOrThrow(ctx);
    if (me.role !== "admin" && me.role !== "editor") {
      throw new ConvexError("Staff access required");
    }

    const all = await ctx.db.query("conversations").collect();
    all.sort((a, b) => (b.lastMessageAt ?? 0) - (a.lastMessageAt ?? 0));

    const userIds = new Set<Id<"users">>();
    for (const c of all) for (const p of c.participants) userIds.add(p);
    const users = await userMap(ctx, [...userIds]);

    const result = [];
    for (const c of all) {
      const msgs = await ctx.db
        .query("messages")
        .withIndex("by_conversation", (q) => q.eq("conversationId", c._id))
        .order("desc")
        .take(100);

      // unread for staff = messages from non-staff senders not read by me
      const unread = msgs.filter(
        (m) =>
          m.senderId !== me._id &&
          !m.readBy.includes(me._id) &&
          users.get(m.senderId)?.role !== "admin" &&
          users.get(m.senderId)?.role !== "editor"
      ).length;

      const participants = c.participants
        .map((p) => publicUser(users.get(p) ?? null))
        .filter(Boolean);

      result.push({
        _id: c._id,
        type: c.type,
        subject: c.subject,
        lastMessageAt: c.lastMessageAt,
        lastMessagePreview: c.lastMessagePreview,
        unread,
        participants,
        createdAt: c._creationTime,
      });
    }
    return result;
  },
});

export const getConversation = query({
  args: { id: v.id("conversations") },
  handler: async (ctx, args) => {
    const me = await getCurrentUser(ctx);
    if (!me) return null;
    const convo = await ctx.db.get(args.id);
    if (!convo) return null;

    const isStaff = me.role === "admin" || me.role === "editor";
    const isParticipant = convo.participants.includes(me._id);
    if (!isParticipant && !isStaff) return null;

    const users = await userMap(ctx, convo.participants);
    return {
      ...convo,
      participants: convo.participants
        .map((p) => publicUser(users.get(p) ?? null))
        .filter(Boolean),
    };
  },
});

export const listMessages = query({
  args: { conversationId: v.id("conversations") },
  handler: async (ctx, args) => {
    const me = await getCurrentUser(ctx);
    if (!me) return [];
    const convo = await ctx.db.get(args.conversationId);
    if (!convo) return [];
    const isStaff = me.role === "admin" || me.role === "editor";
    if (!convo.participants.includes(me._id) && !isStaff) return [];

    const msgs = await ctx.db
      .query("messages")
      .withIndex("by_conversation", (q) =>
        q.eq("conversationId", args.conversationId)
      )
      .order("asc")
      .take(300);

    const users = await userMap(
      ctx,
      msgs.map((m) => m.senderId)
    );

    return msgs.map((m) => ({
      ...m,
      sender: publicUser(users.get(m.senderId) ?? null),
    }));
  },
});

// ── Mutations ────────────────────────────────────────────

export const startConversation = mutation({
  args: {
    withUserId: v.optional(v.id("users")),
    subject: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const me = await getCurrentUserOrThrow(ctx);

    if (args.withUserId && args.withUserId !== me._id) {
      const existing = await findDirect(ctx, me._id, args.withUserId);
      if (existing) return existing._id;
      const target = await ctx.db.get(args.withUserId);
      if (!target) throw new ConvexError("User not found");
      return await ctx.db.insert("conversations", {
        type: "direct",
        participants: [me._id, args.withUserId],
        subject: args.subject,
        createdBy: me._id,
      });
    }

    // Support conversation
    const existing = await findSupport(ctx, me._id);
    if (existing) return existing._id;
    return await ctx.db.insert("conversations", {
      type: "support",
      participants: [me._id],
      subject: args.subject ?? "Support Request",
      createdBy: me._id,
    });
  },
});

export const sendMessage = mutation({
  args: {
    conversationId: v.id("conversations"),
    body: v.string(),
  },
  handler: async (ctx, args) => {
    const me = await getCurrentUserOrThrow(ctx);
    const body = args.body.trim();
    if (!body) throw new ConvexError("Message cannot be empty");
    if (body.length > MAX_BODY) {
      throw new ConvexError(`Message too long (max ${MAX_BODY} characters)`);
    }

    const convo = await ctx.db.get(args.conversationId);
    if (!convo) throw new ConvexError("Conversation not found");

    const isStaff = me.role === "admin" || me.role === "editor";
    const isParticipant = convo.participants.includes(me._id);
    if (!isParticipant && !isStaff) {
      throw new ConvexError("Not a participant in this conversation");
    }

    const messageId = await ctx.db.insert("messages", {
      conversationId: args.conversationId,
      senderId: me._id,
      body,
      readBy: [me._id],
    });

    await ctx.db.patch(args.conversationId, {
      lastMessageAt: Date.now(),
      lastMessagePreview: body.slice(0, 100),
    });

    // Notifications
    if (convo.type === "direct") {
      for (const p of convo.participants) {
        if (p !== me._id) {
          await notify(ctx, p, me._id, `New message from ${me.name}`, body, "/messages");
        }
      }
    } else {
      // Support: notify all admins when a non-staff user writes
      if (!isStaff) {
        const admins = await getAdmins(ctx);
        for (const admin of admins) {
          if (admin._id !== me._id) {
            await notify(ctx, admin._id, me._id, `New support message from ${me.name}`, body, "/admin/chats");
          }
        }
      } else {
        // Staff replying on support thread notifies the user
        for (const p of convo.participants) {
          await notify(ctx, p, me._id, `Reply from Joric Builders Support`, body, "/messages");
        }
      }
    }

    return messageId;
  },
});

export const markConversationRead = mutation({
  args: { conversationId: v.id("conversations") },
  handler: async (ctx, args) => {
    const me = await getCurrentUserOrThrow(ctx);
    const convo = await ctx.db.get(args.conversationId);
    if (!convo) return;
    const isStaff = me.role === "admin" || me.role === "editor";
    if (!convo.participants.includes(me._id) && !isStaff) return;

    const msgs = await ctx.db
      .query("messages")
      .withIndex("by_conversation", (q) =>
        q.eq("conversationId", args.conversationId)
      )
      .order("desc")
      .take(300);

    for (const m of msgs) {
      if (m.senderId !== me._id && !m.readBy.includes(me._id)) {
        await ctx.db.patch(m._id, { readBy: [...m.readBy, me._id] });
      }
    }
  },
});

// ── Notifications ────────────────────────────────────────

export const myNotifications = query({
  args: {},
  handler: async (ctx) => {
    const me = await getCurrentUser(ctx);
    if (!me) return { items: [], unread: 0 };
    const items = await ctx.db
      .query("notifications")
      .withIndex("by_user", (q) => q.eq("userId", me._id))
      .order("desc")
      .take(50);
    return {
      items,
      unread: items.filter((n) => !n.read).length,
    };
  },
});

export const markNotificationRead = mutation({
  args: { id: v.id("notifications") },
  handler: async (ctx, args) => {
    const me = await getCurrentUserOrThrow(ctx);
    const n = await ctx.db.get(args.id);
    if (!n || n.userId !== me._id) return;
    await ctx.db.patch(args.id, { read: true });
  },
});

export const markAllNotificationsRead = mutation({
  args: {},
  handler: async (ctx) => {
    const me = await getCurrentUserOrThrow(ctx);
    const items = await ctx.db
      .query("notifications")
      .withIndex("by_user_unread", (q) =>
        q.eq("userId", me._id).eq("read", false)
      )
      .take(100);
    for (const n of items) {
      await ctx.db.patch(n._id, { read: true });
    }
    return items.length;
  },
});
