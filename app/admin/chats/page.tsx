"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { toast } from "sonner";
import {
  ArrowLeft,
  Check,
  CheckCheck,
  Headset,
  LoaderCircle,
  MessageSquare,
  Search,
  Send,
  Smile,
  AlertCircle,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// ── Types ──────────────────────────────────────────────────────────────────

type ChatParticipant = {
  _id: Id<"users">;
  name?: string;
  email?: string;
  role?: string;
  profileImage?: string;
  profileImageId?: string;
} | null;

type Conversation = {
  _id: Id<"conversations">;
  type?: string;
  subject?: string;
  lastMessageAt?: number;
  lastMessagePreview?: string;
  unread: number;
  participants: ChatParticipant[];
  createdAt: number;
};

type Message = {
  _id: Id<"messages">;
  _creationTime: number;
  conversationId: Id<"conversations">;
  senderId: Id<"users">;
  body: string;
  readBy: Id<"users">[];
  sender: ChatParticipant;
};

// ── Helpers ────────────────────────────────────────────────────────────────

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

function initials(name?: string): string {
  return (
    name
      ?.trim()
      .split(/\s+/)
      .map((p) => p[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) ?? "?"
  );
}

function timeLabel(ts?: number): string {
  if (!ts) return "";
  const d = new Date(ts);
  const now = new Date();
  const sameDay = d.toDateString() === now.toDateString();
  return sameDay
    ? d.toLocaleTimeString("en-KE", { hour: "2-digit", minute: "2-digit" })
    : d.toLocaleDateString("en-KE", { month: "short", day: "numeric" });
}

function dayLabel(ts: number): string {
  const d = new Date(ts);
  const now = new Date();
  if (d.toDateString() === now.toDateString()) return "Today";
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (d.toDateString() === yesterday.toDateString()) return "Yesterday";
  return d.toLocaleDateString("en-KE", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
}

const EMOJIS = [
  "😊","😂","❤️","👍","🙏","🎉","🔥","✅",
  "😮","😢","😎","🤔","👏","💪","🌟","😁",
  "🤗","😄","💯","🙌",
];

// ── Sub-components ─────────────────────────────────────────────────────────

function UserAvatar({
  user,
  size = "size-10",
}: {
  user: ChatParticipant;
  size?: string;
}) {
  const color = avatarColor(user?.name);
  return (
    <Avatar className={`${size} shrink-0 rounded-full border border-border`}>
      <AvatarImage src={user?.profileImage ?? undefined} className="object-cover" />
      <AvatarFallback
        className={`rounded-full text-xs font-semibold ${color.bg} ${color.text}`}
      >
        {initials(user?.name)}
      </AvatarFallback>
    </Avatar>
  );
}

function DayDivider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 py-3">
      <hr className="flex-1 border-border" />
      <span className="text-[11px] font-medium text-muted-foreground px-1 select-none">
        {label}
      </span>
      <hr className="flex-1 border-border" />
    </div>
  );
}

// ── Main page ──────────────────────────────────────────────────────────────

export default function AdminChatsPage() {
  const conversations = useQuery(api.chat.adminConversations);
  const me = useQuery(api.users.current);

  const [activeId, setActiveId] = useState<Id<"conversations"> | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "unread" | "support">("all");
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [showEmoji, setShowEmoji] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  const emojiRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const convo = useQuery(
    api.chat.getConversation,
    activeId ? { id: activeId } : "skip"
  );
  const messages = useQuery(
    api.chat.listMessages,
    activeId ? { conversationId: activeId } : "skip"
  );

  const sendMessage = useMutation(api.chat.sendMessage);
  const markRead = useMutation(api.chat.markConversationRead);

  // Auto-mark read
  useEffect(() => {
    if (activeId && messages && messages.length > 0) {
      markRead({ conversationId: activeId }).catch(() => {});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId, messages?.length]);

  // Scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages?.length]);

  // Click-outside to close emoji picker
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (emojiRef.current && !emojiRef.current.contains(e.target as Node)) {
        setShowEmoji(false);
      }
    }
    if (showEmoji) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showEmoji]);

  // Filtered conversations
  const filtered = useMemo(() => {
    const list = (conversations ?? []) as Conversation[];
    let result = list;
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (c) =>
          c.participants.some(
            (p) =>
              p?.name?.toLowerCase().includes(q) ||
              p?.email?.toLowerCase().includes(q)
          ) || c.lastMessagePreview?.toLowerCase().includes(q)
      );
    }
    if (filter === "unread") result = result.filter((c) => c.unread > 0);
    if (filter === "support") result = result.filter((c) => c.type === "support");
    return result;
  }, [conversations, search, filter]);

  const totalUnread = useMemo(
    () => (conversations ?? []).reduce((s, c) => s + ((c as Conversation).unread ?? 0), 0),
    [conversations]
  );

  const getOtherParticipant = useCallback(
    (c: Conversation | null | undefined): ChatParticipant => {
      if (!c) return null;
      if (c.type === "support") return c.participants?.[0] ?? null;
      return c.participants?.find((p) => p?._id !== me?._id) ?? null;
    },
    [me]
  );

  const send = useCallback(async () => {
    if (!activeId || !draft.trim()) return;
    setSending(true);
    setSendError(null);
    try {
      await sendMessage({ conversationId: activeId, body: draft.trim() });
      setDraft("");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to send";
      setSendError(msg);
      toast.error(msg);
    } finally {
      setSending(false);
      textareaRef.current?.focus();
    }
  }, [activeId, draft, sendMessage]);

  // Group messages by day
  const groupedMessages = useMemo(() => {
    if (!messages) return [];
    const groups: { label: string; messages: Message[] }[] = [];
    for (const msg of messages as Message[]) {
      const label = dayLabel(msg._creationTime);
      const last = groups[groups.length - 1];
      if (!last || last.label !== label) {
        groups.push({ label, messages: [msg] });
      } else {
        last.messages.push(msg);
      }
    }
    return groups;
  }, [messages]);

  // Active conversation's "other" participant (for header)
  const headerOther = useMemo(
    () => getOtherParticipant(convo as Conversation | null),
    [convo, getOtherParticipant]
  );

  return (
    <div className="flex flex-1 min-h-0 overflow-hidden bg-background">
      {/* ── Sidebar ───────────────────────────────────────────────────── */}
      <div
        className={`flex flex-col border-r bg-card w-80 shrink-0 min-h-0 ${
          activeId ? "hidden lg:flex" : "flex"
        }`}
      >
        {/* Sidebar header */}
        <div className="flex items-center justify-between gap-2 px-4 py-3.5 border-b">
          <div className="flex items-center gap-2">
            <Headset className="size-5 text-[#004469] dark:text-blue-400 shrink-0" />
            <h2 className="font-semibold text-sm tracking-tight">Support Inbox</h2>
          </div>
          {totalUnread > 0 && (
            <Badge className="bg-orange-500 hover:bg-orange-500 text-white text-[10px] h-5 min-w-5 flex items-center justify-center rounded-full px-1.5">
              {totalUnread > 99 ? "99+" : totalUnread}
            </Badge>
          )}
        </div>

        {/* Search */}
        <div className="px-3 py-2.5 border-b">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground pointer-events-none" />
            <Input
              placeholder="Search conversations…"
              className="pl-8 h-8 text-sm bg-muted/50 border-transparent focus-visible:border-border focus-visible:bg-background"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-1 px-3 py-2 border-b">
          {(["all", "unread", "support"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`flex-1 text-xs font-medium py-1 rounded-md transition-colors capitalize ${
                filter === f
                  ? "bg-[#004469] text-white"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Conversation list */}
        <div className="flex-1 min-h-0 overflow-y-auto">
          {conversations === undefined ? (
            <div className="flex justify-center py-12">
              <LoaderCircle className="size-5 animate-spin text-muted-foreground" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-16 text-center px-4">
              <div className="rounded-full bg-muted p-4">
                <MessageSquare className="size-6 text-muted-foreground/60" />
              </div>
              <p className="text-sm font-medium text-muted-foreground">No conversations</p>
              <p className="text-xs text-muted-foreground/70">
                {search ? "Try a different search term" : "Nothing to show yet"}
              </p>
            </div>
          ) : (
            filtered.map((c) => {
              const other = getOtherParticipant(c);
              const active = activeId === c._id;
              const color = avatarColor(other?.name);
              return (
                <button
                  key={c._id}
                  onClick={() => setActiveId(c._id)}
                  className={`flex w-full items-center gap-3 px-3 py-3 text-left transition-all border-b border-border/50 relative ${
                    active
                      ? "bg-blue-50 dark:bg-blue-950/30"
                      : "hover:bg-muted/50"
                  }`}
                >
                  {/* Active left accent */}
                  {active && (
                    <span className="absolute left-0 top-2 bottom-2 w-0.5 rounded-r-full bg-[#004469]" />
                  )}

                  {/* Avatar */}
                  <div className="relative shrink-0">
                    <Avatar className="size-10 rounded-full border border-border">
                      <AvatarImage src={other?.profileImage ?? undefined} className="object-cover" />
                      <AvatarFallback
                        className={`rounded-full text-xs font-semibold ${color.bg} ${color.text}`}
                      >
                        {initials(other?.name)}
                      </AvatarFallback>
                    </Avatar>
                    {c.unread > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full bg-orange-500 ring-2 ring-card" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1 mb-0.5">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <p className={`truncate text-sm ${c.unread > 0 ? "font-semibold" : "font-medium"}`}>
                          {other?.name ?? "Unknown"}
                        </p>
                        {c.type === "support" && (
                          <Badge variant="secondary" className="text-[9px] h-4 px-1 shrink-0">
                            Support
                          </Badge>
                        )}
                      </div>
                      <span className="shrink-0 text-[10px] text-muted-foreground">
                        {timeLabel(c.lastMessageAt ?? c.createdAt)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-1">
                      <p className={`truncate text-xs ${c.unread > 0 ? "text-foreground/80" : "text-muted-foreground"}`}>
                        {c.lastMessagePreview ?? "No messages yet"}
                      </p>
                      {c.unread > 0 && (
                        <span className="flex shrink-0 items-center justify-center rounded-full bg-orange-500 text-white text-[10px] font-bold min-w-5 h-5 px-1">
                          {c.unread > 99 ? "99+" : c.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* ── Chat pane ─────────────────────────────────────────────────── */}
      <div className={`flex flex-col flex-1 min-w-0 min-h-0 ${activeId ? "flex" : "hidden lg:flex"}`}>
        {!activeId ? (
          /* Empty state */
          <div className="flex flex-1 flex-col items-center justify-center gap-5 text-center px-6">
            <div className="rounded-full bg-[#004469]/10 dark:bg-blue-900/30 p-6">
              <Headset className="size-12 text-[#004469] dark:text-blue-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-1">Select a conversation</h3>
              <p className="text-sm text-muted-foreground max-w-xs">
                Choose a conversation from the inbox to view messages and reply to users.
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* ── Chat header ── */}
            <div className="flex items-center gap-3 px-4 py-3 border-b bg-card shrink-0">
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden shrink-0 size-8"
                onClick={() => setActiveId(null)}
              >
                <ArrowLeft className="size-4" />
              </Button>

              <UserAvatar user={headerOther} size="size-10" />

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-sm truncate">
                    {headerOther?.name ?? "Unknown"}
                  </p>
                  {convo?.type === "support" && (
                    <Badge variant="secondary" className="text-[10px] h-4 px-1.5 shrink-0 gap-0.5">
                      <Headset className="size-2.5" />
                      Support
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-green-500 shrink-0" />
                  <p className="text-xs text-muted-foreground truncate">
                    {convo?.type === "support"
                      ? "Customer support"
                      : (headerOther?.email ?? "Active now")}
                  </p>
                </div>
              </div>
            </div>

            {/* ── Messages area ── */}
            <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-muted/20">
              <div className="max-w-3xl mx-auto px-4 py-4 space-y-1">
                {messages === undefined ? (
                  <div className="flex justify-center py-12">
                    <LoaderCircle className="size-5 animate-spin text-muted-foreground" />
                  </div>
                ) : messages.length === 0 ? (
                  <div className="flex flex-col items-center gap-3 py-16 text-center">
                    <div className="rounded-full bg-muted p-4">
                      <MessageSquare className="size-6 text-muted-foreground/50" />
                    </div>
                    <p className="text-sm text-muted-foreground">No messages yet — say hello!</p>
                  </div>
                ) : (
                  groupedMessages.map((group) => (
                    <div key={group.label}>
                      <DayDivider label={group.label} />
                      <div className="space-y-1">
                        {group.messages.map((m, idx) => {
                          const mine = m.senderId === me?._id;
                          const isRead = m.readBy && m.readBy.length > 1;
                          const prevMsg = idx > 0 ? group.messages[idx - 1] : null;
                          const nextMsg = idx < group.messages.length - 1 ? group.messages[idx + 1] : null;
                          const sameSenderPrev = prevMsg && prevMsg.senderId === m.senderId;
                          const sameSenderNext = nextMsg && nextMsg.senderId === m.senderId;
                          const isFirstInGroup = !sameSenderPrev;
                          const isLastInGroup = !sameSenderNext;

                          return (
                            <div
                              key={m._id}
                              className={`flex items-end gap-2 ${
                                mine ? "justify-end" : "justify-start"
                              } ${isLastInGroup ? "mb-2" : "mb-0.5"}`}
                            >
                              {/* ── Incoming avatar (left) ── */}
                              {!mine && (
                                <div className="w-8 shrink-0">
                                  {isLastInGroup ? (
                                    <UserAvatar user={m.sender} size="size-8" />
                                  ) : null}
                                </div>
                              )}

                              <div
                                className={`flex max-w-[75%] flex-col ${
                                  mine ? "items-end" : "items-start"
                                }`}
                              >
                                {/* Sender name — first message of group, incoming only */}
                                {!mine && isFirstInGroup && (
                                  <p className="mb-1 ml-1 text-[11px] font-semibold text-primary">
                                    {m.sender?.name ?? "User"}
                                  </p>
                                )}

                                {/* Bubble */}
                                <div
                                  className={`relative px-4 py-2.5 text-[15px] leading-relaxed shadow-sm ${
                                    mine
                                      ? `bg-primary text-primary-foreground ${
                                          isLastInGroup
                                            ? "rounded-2xl rounded-br-md"
                                            : "rounded-2xl rounded-br-md rounded-tr-sm"
                                        }`
                                      : `border border-border/60 bg-card text-foreground ${
                                          isLastInGroup
                                            ? "rounded-2xl rounded-bl-md"
                                            : "rounded-2xl rounded-bl-md rounded-tl-sm"
                                        }`
                                  }`}
                                >
                                  <p className="whitespace-pre-wrap break-words">
                                    {m.body}
                                  </p>

                                  {/* Timestamp + read receipt */}
                                  <div
                                    className={`mt-1 flex items-center justify-end gap-1 ${
                                      mine
                                        ? "text-primary-foreground/70"
                                        : "text-muted-foreground"
                                    }`}
                                  >
                                    <span className="text-[10px]">
                                      {timeLabel(m._creationTime)}
                                    </span>
                                    {mine && isLastInGroup && (
                                      isRead ? (
                                        <CheckCheck className="size-3.5 text-sky-300" />
                                      ) : (
                                        <Check className="size-3.5" />
                                      )
                                    )}
                                  </div>
                                </div>
                              </div>

                              {/* ── Outgoing avatar (right) ── */}
                              {mine && (
                                <div className="w-8 shrink-0">
                                  {isLastInGroup ? (
                                    <UserAvatar user={me} size="size-8" />
                                  ) : null}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))
                )}

                {/* Send error */}
                {sendError && (
                  <div className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-xs text-destructive">
                    <AlertCircle className="size-3.5 shrink-0" />
                    <span>{sendError}</span>
                  </div>
                )}

                <div ref={bottomRef} />
              </div>
            </div>

            {/* ── Composer ── */}
            <div className="border-t bg-card px-4 py-3 shrink-0">
              <div className="relative">
                {/* Emoji picker */}
                {showEmoji && (
                  <div
                    ref={emojiRef}
                    className="absolute bottom-full mb-2 left-0 bg-card border border-border rounded-xl shadow-lg p-2 z-50"
                  >
                    <div className="grid grid-cols-5 gap-1">
                      {EMOJIS.map((emoji) => (
                        <button
                          key={emoji}
                          onClick={() => {
                            setDraft((d) => d + emoji);
                            setShowEmoji(false);
                            textareaRef.current?.focus();
                          }}
                          className="size-9 flex items-center justify-center rounded-lg text-lg hover:bg-muted transition-colors"
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-end gap-2">
                  {/* Emoji toggle */}
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-9 shrink-0 text-muted-foreground hover:text-foreground mb-0.5"
                    onClick={() => setShowEmoji((v) => !v)}
                    aria-label="Emoji picker"
                  >
                    <Smile className="size-5" />
                  </Button>

                  {/* Textarea */}
                  <div className="flex-1 relative">
                    <Textarea
                      ref={textareaRef}
                      placeholder={`Reply to ${headerOther?.name ?? "user"}…`}
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          void send();
                        }
                      }}
                      rows={2}
                      className="resize-none min-h-[2.5rem] max-h-32 text-sm pr-2 py-2.5 leading-relaxed"
                    />
                  </div>

                  {/* Send button */}
                  <Button
                    onClick={() => void send()}
                    disabled={sending || !draft.trim()}
                    size="icon"
                    className="size-9 shrink-0 bg-[#004469] hover:bg-[#005580] text-white rounded-xl mb-0.5 disabled:opacity-50"
                    aria-label="Send message"
                  >
                    {sending ? (
                      <LoaderCircle className="size-4 animate-spin" />
                    ) : (
                      <Send className="size-4" />
                    )}
                  </Button>
                </div>

                <p className="text-[10px] text-muted-foreground/60 mt-1.5 ml-11">
                  Enter ↵ to send · Shift+Enter for new line
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
