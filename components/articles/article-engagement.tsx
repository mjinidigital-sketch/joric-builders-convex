"use client";

import { useEffect, useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { toast } from "sonner";
import {
  LoaderCircle,
  MessageCircle,
  Send,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function getVoterKey() {
  if (typeof window === "undefined") return "";
  let key = localStorage.getItem("jb_voter_key");
  if (!key) {
    key = `v_${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
    localStorage.setItem("jb_voter_key", key);
  }
  return key;
}

export function ArticleEngagement({
  articleId,
}: {
  articleId: Id<"articles">;
}) {
  const [voterKey, setVoterKey] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const reactions = useQuery(api.articles.getReactions, {
    articleId,
    voterKey: voterKey || undefined,
  });
  const comments = useQuery(api.articles.listComments, { articleId });
  const react = useMutation(api.articles.react);
  const createComment = useMutation(api.articles.createComment);

  useEffect(() => {
    const t = setTimeout(() => setVoterKey(getVoterKey()), 0);
    return () => clearTimeout(t);
  }, []);

  const vote = async (type: "like" | "dislike") => {
    if (!voterKey) return;
    try {
      await react({ articleId, type, voterKey });
    } catch {
      toast.error("Could not register your vote");
    }
  };

  const submitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || content.trim().length < 3) {
      toast.error("Please enter your name and a comment");
      return;
    }
    setSubmitting(true);
    try {
      await createComment({
        articleId,
        authorName: name.trim(),
        authorEmail: email.trim() || undefined,
        content: content.trim(),
      });
      setContent("");
      toast.success("Comment posted");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to post comment");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-10">
      {/* Reactions */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-card p-5">
        <div>
          <h3 className="font-semibold">Was this article helpful?</h3>
          <p className="text-sm text-muted-foreground">
            {reactions
              ? `${reactions.likes} found it useful · ${reactions.dislikes} did not`
              : "Loading…"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={reactions?.myVote === "like" ? "default" : "outline"}
            size="sm"
            className="gap-1.5"
            onClick={() => vote("like")}
            disabled={!voterKey}
          >
            <ThumbsUp className="size-4" />
            {reactions?.likes ?? 0}
          </Button>
          <Button
            variant={reactions?.myVote === "dislike" ? "default" : "outline"}
            size="sm"
            className="gap-1.5"
            onClick={() => vote("dislike")}
            disabled={!voterKey}
          >
            <ThumbsDown className="size-4" />
            {reactions?.dislikes ?? 0}
          </Button>
        </div>
      </div>

      {/* Comments */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <MessageCircle className="size-5 text-primary" />
            Comments
            {comments ? (
              <Badge variant="secondary">{comments.length}</Badge>
            ) : null}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {comments === undefined ? (
            <div className="flex justify-center py-6">
              <LoaderCircle className="size-5 animate-spin text-muted-foreground" />
            </div>
          ) : comments.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No comments yet. Be the first to share your thoughts.
            </p>
          ) : (
            <ul className="space-y-4">
              {comments.map((c) => (
                <li key={c._id} className="rounded-lg border bg-muted/30 p-4">
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-sm font-semibold">{c.authorName}</span>
                    <span className="text-xs text-muted-foreground">
                      {new Date(c._creationTime).toLocaleDateString("en-KE", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                  <p className="whitespace-pre-wrap text-sm leading-relaxed">
                    {c.content}
                  </p>
                </li>
              ))}
            </ul>
          )}

          <form onSubmit={submitComment} className="space-y-3 border-t pt-5">
            <div className="grid gap-3 sm:grid-cols-2">
              <Input
                placeholder="Your name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={80}
              />
              <Input
                placeholder="Email (optional)"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                maxLength={120}
              />
            </div>
            <Textarea
              placeholder="Share your thoughts on this article..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
              maxLength={2000}
            />
            <Button type="submit" disabled={submitting} className="gap-1.5">
              {submitting ? (
                <LoaderCircle className="size-4 animate-spin" />
              ) : (
                <Send className="size-4" />
              )}
              Post Comment
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
