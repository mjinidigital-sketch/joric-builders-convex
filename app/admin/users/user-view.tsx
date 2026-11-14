"use client"

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ShieldCheck, Fingerprint, ImageIcon } from "lucide-react"

type AppUser = {
  _id: string
  _creationTime: number
  name: string
  email: string
  mobile?: string
  role: "admin" | "editor" | "viewer" | "user"
  profileImage?: string
  profileImageUrl?: string | null
  profileImageId?: string
  imageTitle?: string
  imageAlt?: string
  imageCaption?: string
  tokenIdentifier: string
}

function Field({
  label,
  value,
  mono = false,
}: {
  label: string
  value?: string | null
  mono?: boolean
}) {
  return (
    <div className="space-y-1">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className={`text-sm ${mono ? "font-mono text-xs" : ""}`}>
        {value || "—"}
      </p>
    </div>
  )
}

export function UserViewSheet({
  open,
  onOpenChange,
  user,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  user: AppUser | null
}) {
  if (!user) return null

  const imageUrl = user.profileImageUrl ?? user.profileImage ?? null
  const initials =
    user.name
      ?.trim()
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "U"

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 overflow-y-auto p-0 sm:max-w-xl"
      >
        <SheetHeader className="border-b px-6 py-5">
          <SheetTitle className="text-lg font-semibold">
            User Details
          </SheetTitle>
          <SheetDescription>
            Profile information and photo metadata.
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-1 flex-col gap-6 px-6 py-6">
          {/* Photo */}
          <div className="space-y-3">
            <div className="flex items-center gap-4">
              <Avatar className="size-20 rounded-2xl border">
                <AvatarImage
                  src={imageUrl ?? undefined}
                  alt={user.imageAlt || user.name}
                  title={user.imageTitle}
                />
                <AvatarFallback className="rounded-2xl bg-primary/10 text-lg font-semibold text-primary">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="truncate text-lg font-semibold">{user.name}</p>
                <Badge
                  variant={user.role === "admin" ? "default" : "secondary"}
                  className="mt-1 capitalize"
                >
                  <ShieldCheck className="mr-1 size-3" />
                  {user.role}
                </Badge>
              </div>
            </div>

            {imageUrl && (
              <figure className="space-y-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imageUrl}
                  alt={user.imageAlt || user.name}
                  title={user.imageTitle}
                  className="max-h-64 w-full rounded-lg border object-cover"
                />
                {user.imageCaption && (
                  <figcaption className="text-sm text-muted-foreground">
                    {user.imageCaption}
                  </figcaption>
                )}
              </figure>
            )}
          </div>

          {/* Details */}
          <div className="grid gap-4 rounded-lg border p-4 sm:grid-cols-2">
            <Field label="Email" value={user.email} />
            <Field label="Phone" value={user.mobile} />
            <Field
              label="Joined"
              value={new Date(user._creationTime).toLocaleDateString("en-KE", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            />
            <Field
              label="User ID"
              value={user._id}
              mono
            />
          </div>

          {/* Image SEO metadata */}
          {(user.imageTitle || user.imageAlt || user.imageCaption) && (
            <div className="space-y-3 rounded-lg border border-dashed p-4">
              <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                <ImageIcon className="size-3.5" />
                Image SEO metadata
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Title" value={user.imageTitle} />
                <Field label="Alt text" value={user.imageAlt} />
                <div className="sm:col-span-2">
                  <Field label="Caption" value={user.imageCaption} />
                </div>
              </div>
            </div>
          )}

          <div className="mt-auto rounded-lg bg-muted/40 p-4">
            <p className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              <Fingerprint className="size-3.5" />
              Identity
            </p>
            <p className="break-all font-mono text-xs text-muted-foreground">
              {user.tokenIdentifier}
            </p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
