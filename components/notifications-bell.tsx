"use client";

import { useRouter } from "next/navigation";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import {
  Bell,
  CheckCheck,
  LoaderCircle,
  MessageSquare,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function timeAgo(ts: number) {
  const diff = Date.now() - ts;
  const m = Math.floor(diff / 60000);
  if (m < 1) return "now";
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h`;
  return `${Math.floor(h / 24)}d`;
}

export function NotificationsBell({ chatHref }: { chatHref: string }) {
  const router = useRouter();
  const data = useQuery(api.chat.myNotifications);
  const markRead = useMutation(api.chat.markNotificationRead);
  const markAll = useMutation(api.chat.markAllNotificationsRead);

  const unread = data?.unread ?? 0;
  const items = data?.items ?? [];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="relative rounded-full"
            aria-label="Notifications"
          />
        }
      >
        <Bell className="size-4" />
        {unread > 0 && (
          <span className="absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-white">
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-80 rounded-xl p-0">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex items-center justify-between px-4 py-3">
            <span className="font-semibold">Notifications</span>
            {unread > 0 && (
              <Button
                variant="ghost"
                size="sm"
                className="h-7 gap-1 text-xs"
                onClick={() => markAll({})}
              >
                <CheckCheck className="size-3.5" /> Mark all read
              </Button>
            )}
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator className="m-0" />

        <div className="max-h-96 overflow-y-auto">
          {data === undefined ? (
            <div className="flex justify-center py-8">
              <LoaderCircle className="size-5 animate-spin text-muted-foreground" />
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-10 text-center">
              <Bell className="size-8 text-muted-foreground/50" />
              <p className="text-sm text-muted-foreground">
                No notifications yet
              </p>
            </div>
          ) : (
            items.map((n) => (
              <button
                key={n._id}
                className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-muted/60 ${
                  n.read ? "opacity-70" : "bg-primary/5"
                }`}
                onClick={() => {
                  if (!n.read) markRead({ id: n._id });
                  const target = n.link || chatHref;
                  if (target === "/messages") {
                    window.dispatchEvent(new CustomEvent("open-chat-popup"));
                  } else {
                    router.push(target);
                  }
                }}
              >
                <div
                  className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full ${
                    n.read
                      ? "bg-muted text-muted-foreground"
                      : "bg-primary/15 text-primary"
                  }`}
                >
                  <MessageSquare className="size-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{n.title}</p>
                  <p className="line-clamp-2 text-xs text-muted-foreground">
                    {n.body}
                  </p>
                  <p className="mt-0.5 text-[10px] text-muted-foreground/70">
                    {timeAgo(n._creationTime)}
                  </p>
                </div>
                {!n.read && (
                  <span className="mt-2 size-2 shrink-0 rounded-full bg-primary" />
                )}
              </button>
            ))
          )}
        </div>

        <DropdownMenuSeparator className="m-0" />
        <button
          className="w-full px-4 py-2.5 text-center text-xs font-medium text-primary hover:bg-muted/60"
          onClick={() => {
            if (chatHref === "/messages") {
              window.dispatchEvent(new CustomEvent("open-chat-popup"));
            } else {
              router.push(chatHref);
            }
          }}
        >
          Open messages
        </button>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
