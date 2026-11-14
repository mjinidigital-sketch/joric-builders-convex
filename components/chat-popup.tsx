"use client";

import { useState, useEffect, useRef, useMemo, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { useAuth } from "@clerk/nextjs";
import Link from "next/link";
import { toast } from "sonner";
import {
  ArrowLeft,
  Check,
  CheckCheck,
  Headset,
  LoaderCircle,
  MessageCircle,
  MessageSquare,
  Plus,
  Search,
  Send,
  Smile,
  X,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type ChatParticipant = {
  _id: string;
  name?: string;
  email?: string;
  role?: string;
  profileImage?: string;
} | null;

type Conversation = {
  _id: string;
  type: string;
  subject?: string;
  isSupport?: boolean;
  lastMessageAt?: number;
  lastMessagePreview?: string;
  unread: number;
  otherUser?: ChatParticipant;
};

function initials(name?: string) {
  return (
    name
      ?.trim()
      .split(/\s+/)
      .map((p) => p[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "?"
  );
}

function timeLabel(ts?: number) {
  if (!ts) return "";
  const d = new Date(ts);
  const now = new Date();
  return d.toDateString() === now.toDateString()
    ? d.toLocaleTimeString("en-KE", { hour: "2-digit", minute: "2-digit" })
    : d.toLocaleDateString("en-KE", { month: "short", day: "numeric" });
}

function dayLabel(ts: number) {
  const d = new Date(ts);
  const now = new Date();
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (d.toDateString() === now.toDateString()) return "Today";
  if (d.toDateString() === yesterday.toDateString()) return "Yesterday";
  return d.toLocaleDateString("en-KE", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

function convoName(c: Conversation) {
  return c.isSupport || c.type === "support"
    ? "Joric Builders Support"
    : (c.otherUser?.name ?? c.subject ?? "Conversation");
}

const EMOJI_LIST = [
  "😊", "👍", "🙏", "✅", "📋",
  "🏗️", "💬", "❓", "💯", "🎉",
  "👋", "🔑", "📅", "💰", "🏠",
  "🛠️", "📞", "✉️", "🌟",
];

/* ── Avatar colors ───────────────────────────────────────── */
const AVATAR_COLORS: { bg: string; text: string }[] = [
  { bg: "bg-blue-500",   text: "text-white" },
  { bg: "bg-purple-500", text: "text-white" },
  { bg: "bg-green-500",  text: "text-white" },
  { bg: "bg-orange-500", text: "text-white" },
  { bg: "bg-red-500",    text: "text-white" },
  { bg: "bg-indigo-500", text: "text-white" },
  { bg: "bg-teal-500",   text: "text-white" },
  { bg: "bg-pink-500",   text: "text-white" },
];

function avatarColor(name?: string): { bg: string; text: string } {
  if (!name) return AVATAR_COLORS[0];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

function ChatAvatar({
  name,
  image,
  size = "size-10",
  className = "",
}: {
  name?: string;
  image?: string;
  size?: string;
  className?: string;
}) {
  const color = avatarColor(name);
  return (
    <Avatar className={`${size} rounded-full border border-slate-200 ${className}`}>
      <AvatarImage src={image} alt={name} className="object-cover" />
      <AvatarFallback
        className={`rounded-full text-xs font-semibold ${color.bg} ${color.text}`}
      >
        {initials(name)}
      </AvatarFallback>
    </Avatar>
  );
}

/* ════════════════════════════════════════════════════════
   CHAT POPUP
════════════════════════════════════════════════════════ */
export default function ChatPopup() {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"list" | "chat">("list");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [search, setSearch] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const emojiRef = useRef<HTMLDivElement>(null);

  const portalReady = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  /* Open popup when triggered by external links (navbar, notifications, /messages) */
  useEffect(() => {
    function handleOpen() {
      setOpen(true);
    }
    window.addEventListener("open-chat-popup", handleOpen);
    return () => window.removeEventListener("open-chat-popup", handleOpen);
  }, []);

  const { isSignedIn, isLoaded } = useAuth();

  const conversations = useQuery(
    api.chat.myConversations,
    isSignedIn ? {} : "skip"
  ) as Conversation[] | undefined;

  const convo = useQuery(
    api.chat.getConversation,
    activeId ? { id: activeId as Id<"conversations"> } : "skip"
  );

  const messages = useQuery(
    api.chat.listMessages,
    activeId ? { conversationId: activeId as Id<"conversations"> } : "skip"
  );

  const me = useQuery(api.users.current);

  const startConversation = useMutation(api.chat.startConversation);
  const sendMessage = useMutation(api.chat.sendMessage);
  const markRead = useMutation(api.chat.markConversationRead);

  /* Mark read when opening a convo */
  useEffect(() => {
    if (activeId && messages && messages.length > 0) {
      markRead({ conversationId: activeId as Id<"conversations"> });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId, messages?.length]);

  /* Scroll to bottom on new messages */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages?.length]);

  /* Focus textarea when switching to chat */
  useEffect(() => {
    if (view === "chat" && open) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [view, open, activeId]);

  /* Close emoji picker on outside click */
  useEffect(() => {
    if (!showEmoji) return;
    function handler(e: MouseEvent) {
      if (emojiRef.current && !emojiRef.current.contains(e.target as Node)) {
        setShowEmoji(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [showEmoji]);

  const sorted = useMemo(
    () =>
      [...(conversations ?? [])].sort(
        (a, b) => (b.lastMessageAt ?? 0) - (a.lastMessageAt ?? 0)
      ),
    [conversations]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return sorted;
    return sorted.filter(
      (c) =>
        convoName(c).toLowerCase().includes(q) ||
        (c.lastMessagePreview ?? "").toLowerCase().includes(q)
    );
  }, [sorted, search]);

  /* Total unread badge */
  const totalUnread = useMemo(
    () => sorted.reduce((s, c) => s + (c.unread ?? 0), 0),
    [sorted]
  );

  const openConvo = (id: string) => {
    setActiveId(id);
    setView("chat");
  };

  const openSupport = async () => {
    try {
      const id = await startConversation({ subject: "Support Request" });
      openConvo(id);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to start chat");
    }
  };

  const send = async () => {
    if (!activeId || !draft.trim()) return;
    setSending(true);
    setSendError(null);
    try {
      await sendMessage({ conversationId: activeId as Id<"conversations">, body: draft.trim() });
      setDraft("");
      inputRef.current?.focus();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to send";
      setSendError(msg);
      toast.error(msg);
    } finally {
      setSending(false);
    }
  };

  const goBack = () => {
    setView("list");
    setActiveId(null);
    setDraft("");
  };

  const toggle = () => setOpen((o) => !o);

  const insertEmoji = (emoji: string) => {
    setDraft((d) => d + emoji);
    setShowEmoji(false);
    inputRef.current?.focus();
  };

  /* ── Chat header info ─────────────────────────── */
  const headerName =
    convo?.type === "support"
      ? "Joric Builders Support"
      : (convo?.subject ??
        (convo?.participants as ChatParticipant[] | undefined)
          ?.filter((p) => p && p._id !== me?._id)
          .map((p) => p?.name)
          .filter(Boolean)
          .join(", ") ??
        "Conversation");

  const headerParticipant = (
    convo?.participants as ChatParticipant[] | undefined
  )?.find((p) => p && p._id !== me?._id);

  /* ── Render ───────────────────────────────────── */
  const content = (
    <div
      className="fixed bottom-2 right-6 z-50  sm:right-6"
    >
      {/* ── Chat panel ────────────────────────────── */}
      {open && (
        <div
          className={[
            /* Modern card design, rounded corners */
            "light flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl",
            "w-[calc(100vw-2rem)] max-w-[360px] sm:w-[360px]",
            /* Height: fit within viewport, below navbar (~64px) */
            "h-[calc(100dvh-7rem)] max-h-[500px] min-h-[300px]",
            /* Animation */
            "transition-all duration-300 ease-out origin-bottom-right",
            "opacity-100 scale-100 translate-y-0 pointer-events-auto",
          ].join(" ")}
          style={{ colorScheme: "light" }}
        >
        {/* ════════════ NOT LOADED ══════════ */}
        {!isLoaded ? (
          <div className="flex flex-1 items-center justify-center bg-white">
            <LoaderCircle className="size-6 animate-spin text-[#004469]" />
          </div>
        ) : !isSignedIn ? (
          /* ════════════ NOT SIGNED IN ══════════ */
          <>
            {/* Header */}
            <div className="flex items-center justify-between bg-[#004469] px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <div className="flex size-8 items-center justify-center rounded-full bg-white/20">
                  <Headset className="size-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Joric Builders</p>
                  <p className="flex items-center gap-1 text-[10px] text-white/70">
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    Support chat
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="flex size-8 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/15 hover:text-white"
                aria-label="Close chat"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex flex-1 flex-col items-center justify-center gap-5 bg-white px-6 py-8 text-center">
              <div className="relative">
                <div className="flex size-16 items-center justify-center rounded-2xl bg-[#004469]/10 ring-4 ring-[#004469]/5">
                  <MessageCircle className="size-8 text-[#004469]" />
                </div>
                <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-orange-500 text-[9px] font-bold text-white shadow">
                  !
                </span>
              </div>

              <div>
                <p className="text-base font-black text-slate-900">
                  Sign in to chat with us
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                  Get quotes, project updates and direct support — all in one
                  place.
                </p>
              </div>

              <Button
                render={<Link href="/sign-in" />}
                nativeButton={false}
                className="h-10 w-full rounded-xl bg-[#004469] text-sm text-white shadow-md hover:bg-[#004469]/90"
              >
                Sign In to Continue
              </Button>

              <p className="text-[11px] text-slate-500">
                No account?{" "}
                <Link
                  href="/sign-up"
                  className="font-semibold text-[#004469] underline-offset-2 hover:underline"
                >
                  Create one free
                </Link>
              </p>
            </div>
          </>
        ) : view === "list" ? (
          /* ════════════ CONVERSATION LIST ════════════ */
          <>
            {/* Header */}
            <div className="flex items-center justify-between bg-[#004469] px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <Avatar className="size-8 rounded-full border-2 border-white/30">
                  <AvatarImage src={me?.profileImage} alt={me?.name} />
                  <AvatarFallback className="rounded-full bg-white/20 text-[10px] font-bold text-white">
                    {initials(me?.name)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-bold text-white">
                    {me?.name ?? "Messages"}
                  </p>
                  <p className="text-[10px] text-white/70">
                    {sorted.length} conversation{sorted.length !== 1 ? "s" : ""}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="flex size-8 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/15 hover:text-white"
                aria-label="Close chat"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Search */}
            <div className="shrink-0 border-b border-slate-100 bg-white px-4 py-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-slate-400" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search conversations…"
                  className="h-10 rounded-xl border-slate-200 bg-slate-50/90 pl-9 pr-9 text-[13px] text-slate-800 placeholder:text-slate-400 focus:border-[#004469]/40 focus:bg-white focus:ring-4 focus:ring-[#004469]/[0.06]"
                />
                {search && (
                  <button
                    onClick={() => setSearch("")}
                    className="absolute right-2 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
                    aria-label="Clear search"
                  >
                    <X className="size-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* List */}
            <div className="min-h-0 flex-1 overflow-y-auto bg-white">
              {conversations === undefined ? (
                <div className="flex justify-center py-10">
                  <LoaderCircle className="size-5 animate-spin text-slate-400" />
                </div>
              ) : sorted.length === 0 ? (
                <div className="flex flex-col items-center gap-3 px-5 py-12 text-center">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-[#004469]/10">
                    <MessageSquare className="size-5 text-[#004469]" />
                  </div>
                  <p className="text-sm font-semibold text-slate-800">No conversations yet</p>
                  <p className="text-xs leading-relaxed text-slate-500">
                    Start a support chat and our team will reply right here.
                  </p>
                  <button
                    onClick={openSupport}
                    className="mt-1 flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
                  >
                    <Headset className="size-3.5 text-[#004469]" />
                    Contact Support
                  </button>
                </div>
              ) : filtered.length === 0 ? (
                <p className="px-5 py-8 text-center text-xs text-slate-500">
                  No results for &ldquo;{search}&rdquo;
                </p>
              ) : (
                filtered.map((c) => {
                  const name = convoName(c);
                  const isSupport = c.isSupport || c.type === "support";
                  return (
                    <button
                      key={c._id}
                      onClick={() => openConvo(c._id)}
                      className="flex w-full items-center gap-3.5 border-b border-slate-100/80 px-4 py-4 text-left transition-colors duration-200 hover:bg-slate-50/90 active:bg-blue-50"
                    >
                      {/* Avatar */}
                      <div className="relative shrink-0">
                        {isSupport ? (
                          <div className="flex size-10 items-center justify-center rounded-full bg-[#004469] text-white">
                            <Headset className="size-4" />
                          </div>
                        ) : (
                          <ChatAvatar
                            name={name}
                            image={c.otherUser?.profileImage}
                            size="size-10"
                          />
                        )}
                        {c.unread > 0 && (
                          <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-orange-500 text-[8px] font-bold text-white shadow">
                            {c.unread > 9 ? "9+" : c.unread}
                          </span>
                        )}
                      </div>

                      {/* Text */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-1">
                          <p
                            className={`truncate text-xs ${
                              c.unread > 0
                                ? "font-bold text-slate-900"
                                : "font-medium text-slate-800"
                            }`}
                          >
                            {name}
                          </p>
                          <span
                            className={`shrink-0 text-[10px] ${
                              c.unread > 0
                                ? "font-semibold text-orange-500"
                                : "text-slate-400"
                            }`}
                          >
                            {timeLabel(c.lastMessageAt)}
                          </span>
                        </div>
                        <p
                          className={`mt-0.5 truncate text-[11px] ${
                            c.unread > 0
                              ? "font-medium text-slate-700"
                              : "text-slate-400"
                          }`}
                        >
                          {c.lastMessagePreview || "No messages yet"}
                        </p>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </>
        ) : (
          /* ════════════ ACTIVE CHAT ══════════ */
          <>
            {/* Header */}
            <div className="flex items-center gap-3 bg-gradient-to-r from-[#003653] via-[#004469] to-[#07577b] px-4 py-3.5">
              <button
                onClick={goBack}
                className="flex size-7 shrink-0 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Back"
              >
                <ArrowLeft className="size-4" />
              </button>

              {convo?.type === "support" ? (
                <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/20">
                  <Headset className="size-4 text-white" />
                </div>
              ) : (
                <ChatAvatar
                  name={headerName}
                  image={headerParticipant?.profileImage}
                  size="size-8"
                  className="border-2 border-white/30"
                />
              )}

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-white">
                  {headerName}
                </p>
                <p className="flex items-center gap-1 text-[11px] text-white/70">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  Customer support
                </p>
              </div>
            </div>

            {/* Messages area — always light bg */}
            <div
              className="min-h-0 flex-1 overflow-y-auto px-4 py-4"
              style={{ background: "#f8fafc" /* slate-50, explicit to force light */ }}
            >
              {messages === undefined ? (
                <div className="flex justify-center py-10">
                  <LoaderCircle className="size-5 animate-spin text-slate-400" />
                </div>
              ) : messages.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
                  <MessageSquare className="size-8 text-slate-200" />
                  <p className="text-xs text-slate-400">
                    No messages yet — say hello!
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-0.5">
                  {messages.map((m, i) => {
                    const mine = m.senderId === me?._id;
                    const prev = messages[i - 1];
                    const next = messages[i + 1];
                    const sameSenderPrev = prev && prev.senderId === m.senderId;
                    const sameSenderNext = next && next.senderId === m.senderId;
                    const showDay =
                      !prev ||
                      new Date(prev._creationTime).toDateString() !==
                        new Date(m._creationTime).toDateString();

                    return (
                      <div key={m._id}>
                        {/* Day divider */}
                        {showDay && (
                          <div className="my-4 flex items-center gap-2">
                            <div className="h-px flex-1 bg-slate-200" />
                            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[9px] font-medium uppercase tracking-wider text-slate-500">
                              {dayLabel(m._creationTime)}
                            </span>
                            <div className="h-px flex-1 bg-slate-200" />
                          </div>
                        )}

                        {/* Message row */}
                        <div
                          className={`flex items-end gap-1.5 ${
                            mine ? "justify-end" : "justify-start"
                          } ${sameSenderNext ? "mb-0.5" : "mb-2"}`}
                        >
                          {/* Avatar (incoming, left side) */}
                          {!mine &&
                            (sameSenderPrev ? (
                              <span className="w-6 shrink-0" />
                            ) : (
                              <ChatAvatar
                                name={m.sender?.name}
                                image={m.sender?.profileImage}
                                size="size-6"
                              />
                            ))}

                          {/* Bubble */}
                          <div
                            className={[
                              "max-w-[82%] px-3.5 py-2.5 text-[13px] leading-[1.55] shadow-sm sm:max-w-[78%]",
                              mine
                                ? [
                                    "rounded-2xl rounded-br-md bg-[#004469] text-white shadow-[#004469]/10",
                                    sameSenderPrev ? "rounded-tr-sm" : "",
                                  ].join(" ")
                                : [
                                    "rounded-2xl rounded-bl-md border border-slate-200/90 bg-white text-slate-800",
                                    sameSenderPrev ? "rounded-tl-sm" : "",
                                    avatarColor(m.sender?.name)
                                  ].join(" "),
                            ].join(" ")}
                          >
                            {!mine && !sameSenderPrev && (
                              <p className="mb-0.5 text-[9px] font-bold uppercase tracking-wide text-[#004469]/70">
                                {m.sender?.name ?? "Joric Builders"}
                              </p>
                            )}
                            <p className="whitespace-pre-wrap break-words">
                              {m.body}
                            </p>
                            <p
                              className={`mt-0.5 flex items-center justify-end gap-1 text-[9px] ${
                                mine
                                  ? "text-white/60"
                                  : "text-slate-400"
                              }`}
                            >
                              {timeLabel(m._creationTime)}
                              {mine &&
                                (m.readBy?.length > 1 ? (
                                  <CheckCheck className="size-2.5 text-sky-300" />
                                ) : (
                                  <Check className="size-2.5 opacity-60" />
                                ))}
                            </p>
                          </div>

                          {/* Avatar (outgoing, right side) */}
                          {mine &&
                            (sameSenderPrev ? (
                              <span className="w-6 shrink-0" />
                            ) : (
                              <ChatAvatar
                                name={me?.name}
                                image={me?.profileImage}
                                size="size-6"
                              />
                            ))}
                        </div>
                      </div>
                    );
                  })}

                  {/* Send error */}
                  {sendError && (
                    <div className="mx-4 mb-2 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[11px] text-red-700">
                      <span className="font-semibold">Failed to send:</span>
                      <span className="truncate">{sendError}</span>
                      <button
                        onClick={() => setSendError(null)}
                        className="ml-auto shrink-0 text-red-400 hover:text-red-600"
                        aria-label="Dismiss error"
                      >
                        <X className="size-3" />
                      </button>
                    </div>
                  )}

                  <div ref={bottomRef} />
                </div>
              )}
            </div>

            {/* Composer */}
            <div className="relative shrink-0 border-t border-slate-100 bg-white px-4 py-3.5">
              {/* Emoji picker */}
              {showEmoji && (
                <div
                  ref={emojiRef}
                  className="absolute bottom-full left-3 mb-2 grid grid-cols-5 gap-1 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl"
                >
                  {EMOJI_LIST.map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => insertEmoji(emoji)}
                      className="flex size-9 items-center justify-center rounded-xl text-lg transition hover:bg-slate-100 active:scale-95"
                      aria-label={emoji}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              )}

              <div className="flex items-end gap-2">
                {/* Emoji button */}
                <button
                  onClick={() => setShowEmoji((s) => !s)}
                  className={`mb-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    showEmoji
                      ? "bg-[#004469] text-white"
                      : "text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                  }`}
                  aria-label="Emoji picker"
                >
                  <Smile className="size-4" />
                </button>

                {/* Textarea */}
                <div className="relative flex-1">
                  <textarea
                    ref={inputRef}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        void send();
                      }
                    }}
                    placeholder="Write a message..."
                    rows={1}
                    maxLength={4000}
                    aria-label="Write a message"
                    style={{ resize: "none" }}
                    className="max-h-32 min-h-11 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-[13px] leading-5 text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-[#004469]/40 focus:bg-white focus:ring-4 focus:ring-[#004469]/[0.07]"
                  />
                </div>

                {/* Send */}
                <Button
                  onClick={() => void send()}
                  disabled={sending || !draft.trim()}
                  size="icon"
                  className="mb-0.5 size-11 shrink-0 rounded-2xl bg-[#004469] text-white shadow-lg shadow-[#004469]/20 transition-all hover:-translate-y-0.5 hover:bg-[#004469]/90 disabled:translate-y-0 disabled:opacity-40"
                  aria-label="Send"
                >
                  {sending ? (
                    <LoaderCircle className="size-3.5 animate-spin" />
                  ) : (
                    <Send className="size-3.5" />
                  )}
                </Button>
              </div>
            </div>
          </>
        )}
        </div>
      )}

      {/* ── FAB trigger button ──────────────────────── */}
      {!open && (
        <button
          onClick={toggle}
          aria-label="Open chat"
          className="pointer-events-auto flex size-11 items-center justify-center rounded-full bg-accent text-white shadow-xl shadow-[#004469]/35 ring-4 ring-white/90 transition-all duration-200 hover:scale-105 hover:bg-[#004469]/90 hover:shadow-2xl active:scale-95"
        >
          <MessageCircle className="size-6" />

          {/* Unread badge on FAB */}
          {totalUnread > 0 && (
            <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-orange-500 text-[9px] font-bold text-white shadow-md ring-2 ring-white">
              {totalUnread > 9 ? "9+" : totalUnread}
            </span>
          )}
        </button>
      )}
    </div>
  );

  return portalReady ? createPortal(content, document.body) : null;
}
