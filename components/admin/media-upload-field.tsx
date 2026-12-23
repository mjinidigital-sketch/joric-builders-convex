"use client"

import { useRef, useState } from "react"
import { useMutation, useConvex } from "convex/react"
import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { toast } from "sonner"
import {
  FileVideo,
  Image as ImageIcon,
  LoaderCircle,
  RefreshCw,
  Trash2,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

type MediaKind = "image" | "video" | "auto"

function isVideoUrl(url: string) {
  return /\.(mp4|webm|mov|m4v|ogg)(\?|#|$)/i.test(url)
}

function resolveKind(url: string, kind: MediaKind) {
  if (kind === "auto") return isVideoUrl(url) ? "video" : "image"
  return kind
}

export function MediaUploadField({
  id,
  label,
  value,
  onChange,
  accept = "image/*",
  kind = "auto",
  hint,
  compact = false,
}: {
  id?: string
  label?: string
  value: string
  onChange: (url: string) => void
  accept?: string
  kind?: MediaKind
  hint?: string
  compact?: boolean
}) {
  const generateUploadUrl = useMutation(api.siteSettings.generateUploadUrl)
  const convex = useConvex()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [dragOver, setDragOver] = useState(false)

  const handleFile = async (file: File | undefined) => {
    if (!file) return
    const expected = accept.includes("video") ? "video" : "image"
    const isImage = file.type.startsWith("image/")
    const isVideo = file.type.startsWith("video/")
    if (expected === "image" ? !isImage : !(isImage || isVideo)) {
      toast.error(
        expected === "image"
          ? "Please select an image file"
          : "Please select an image or video file"
      )
      return
    }
    setUploading(true)
    try {
      const uploadUrl = await generateUploadUrl()
      const res = await fetch(uploadUrl, {
        method: "POST",
        headers: { "Content-Type": file.type },
        body: file,
      })
      if (!res.ok) throw new Error("Upload failed")
      const { storageId } = (await res.json()) as {
        storageId: Id<"_storage">
      }
      const url = await convex.query(api.siteSettings.fileUrl, { storageId })
      if (!url) throw new Error("Could not resolve uploaded file URL")
      onChange(url)
      toast.success("Media uploaded")
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to upload media")
    } finally {
      setUploading(false)
      if (fileInputRef.current) fileInputRef.current.value = ""
    }
  }

  const previewKind = value ? resolveKind(value, kind) : null

  const preview = value && previewKind === "video" ? (
    <video
      src={value}
      muted
      playsInline
      preload="metadata"
      className={compact ? "h-full w-full object-cover" : "h-36 w-full rounded-md object-cover"}
    />
  ) : value ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={value}
      alt={label ? `${label} preview` : "Media preview"}
      className={compact ? "h-full w-full object-cover" : "h-36 w-full rounded-md object-cover"}
    />
  ) : null

  const actions = value ? (
    <div className="flex items-center gap-1.5">
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="h-7 gap-1 px-2 text-xs"
        disabled={uploading}
        onClick={() => fileInputRef.current?.click()}
      >
        {uploading ? (
          <LoaderCircle className="size-3.5 animate-spin" />
        ) : (
          <RefreshCw className="size-3.5" />
        )}
        Replace
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="h-7 gap-1 px-2 text-xs text-destructive hover:bg-destructive/10"
        onClick={() => onChange("")}
      >
        <Trash2 className="size-3.5" />
        Remove
      </Button>
    </div>
  ) : null

  const dropzone = !value && (
    <button
      type="button"
      disabled={uploading}
      onClick={() => fileInputRef.current?.click()}
      onDragOver={(e) => {
        e.preventDefault()
        setDragOver(true)
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragOver(false)
        void handleFile(e.dataTransfer.files?.[0])
      }}
      className={`flex w-full flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed px-4 text-muted-foreground transition-colors ${
        compact ? "h-24" : "h-28"
      } ${
        dragOver
          ? "border-primary bg-primary/10 text-foreground"
          : "border-border bg-muted/20 hover:border-primary/50 hover:bg-primary/5"
      }`}
    >
      {uploading ? (
        <LoaderCircle className="size-5 animate-spin text-primary" />
      ) : accept.includes("video") ? (
        <FileVideo className="size-5" />
      ) : (
        <ImageIcon className="size-5" />
      )}
      <span className="text-xs font-medium">
        {uploading
          ? "Uploading..."
          : dragOver
            ? "Drop file here"
            : compact
              ? "Click or drop media"
              : "Click or drag & drop to upload"}
      </span>
      {!compact && (
        <span className="text-[11px] text-muted-foreground/80">
          {accept.includes("video") ? "Images or videos" : "JPG, PNG, WebP, SVG"}
        </span>
      )}
    </button>
  )

  if (compact) {
    return (
      <div className="flex flex-col gap-1.5">
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => void handleFile(e.target.files?.[0])}
        />
        {value ? (
          <div className="group relative h-24 overflow-hidden rounded-md border bg-muted/30">
            {preview}
            {previewKind === "video" && (
              <span className="absolute left-1.5 top-1.5 rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-medium text-white">
                Video
              </span>
            )}
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 bg-black/50 p-1 opacity-0 transition-opacity group-hover:opacity-100">
              {actions}
            </div>
          </div>
        ) : (
          dropzone
        )}
      </div>
    )
  }

  return (
    <div className="space-y-1.5">
      {label && (
        <Label htmlFor={id} className="text-xs font-semibold">
          {label}
        </Label>
      )}
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => void handleFile(e.target.files?.[0])}
      />
      {value ? (
        <div className="space-y-1.5">
          <div className="group relative overflow-hidden rounded-lg border bg-muted/20">
            {preview}
            {previewKind === "video" && (
              <span className="absolute left-2 top-2 rounded bg-black/60 px-2 py-0.5 text-[11px] font-medium text-white">
                Video
              </span>
            )}
          </div>
          {actions}
        </div>
      ) : (
        dropzone
      )}
      {hint && <p className="text-[11px] text-muted-foreground">{hint}</p>}
    </div>
  )
}
