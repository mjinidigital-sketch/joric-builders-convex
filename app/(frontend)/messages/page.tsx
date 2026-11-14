"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/**
 * The chat experience is now a floating popup available on every page.
 * This route dispatches an event to open the popup, then redirects home
 * so old links (notifications, bookmarks) don't 404.
 */
export default function MessagesPage() {
  const router = useRouter();

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("open-chat-popup"));
    router.replace("/");
  }, [router]);

  return null;
}
