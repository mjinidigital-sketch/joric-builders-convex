"use client"

import { useRef, useState } from "react"
import { useMutation, useAction } from "convex/react"
import { api } from "@/convex/_generated/api"
import type { Doc, Id } from "@/convex/_generated/dataModel"
import { z } from "zod"
import { toast } from "sonner"
import { ImagePlus, LoaderCircle, Upload, X } from "lucide-react"

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

type AppUser = Doc<"users"> & { profileImageUrl?: string | null }

const userSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Enter a valid email address"),
  mobile: z
    .string()
    .trim()
    .regex(/^[+]?\d[\d\s-]{6,14}$/, "Enter a valid phone number")
    .optional()
    .or(z.literal("")),
  role: z.enum(["admin", "user"]),
  profileImage: z
    .string()
    .trim()
    .url("Enter a valid image URL")
    .optional()
    .or(z.literal("")),
  imageTitle: z.string().trim().max(120).optional().or(z.literal("")),
  imageAlt: z.string().trim().max(200).optional().or(z.literal("")),
  imageCaption: z.string().trim().max(300).optional().or(z.literal("")),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .optional()
    .or(z.literal("")),
})

type UserFormValues = z.infer<typeof userSchema>

type FieldErrors = Partial<Record<keyof UserFormValues, string>>

const emptyForm: UserFormValues = {
  name: "",
  email: "",
  mobile: "",
  role: "user",
  profileImage: "",
  imageTitle: "",
  imageAlt: "",
  imageCaption: "",
  password: "",
}

export function UserFormSheet({
  open,
  onOpenChange,
  user,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  user: AppUser | null
}) {
  const isEdit = user !== null
  const createUser = useAction(api.users.create)
  const updateUser = useMutation(api.users.update)
  const generateUploadUrl = useMutation(api.users.generateUploadUrl)

  const [form, setForm] = useState<UserFormValues>(emptyForm)
  const [profileImageId, setProfileImageId] = useState<string | null>(
    null
  )
  const [previewObjectUrl, setPreviewObjectUrl] = useState<string | null>(null)
  const [fileName, setFileName] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Sync form when sheet opens/closes or user changes
  const [prevKey, setPrevKey] = useState<string | null>(null)
  const formKey = open ? (user?._id ?? "new") : null
  if (formKey !== prevKey) {
    setPrevKey(formKey)
    setErrors({})
    setProfileImageId(user?.profileImageId ?? null)
    setPreviewObjectUrl(null)
    setFileName(null)
    setForm(
      user
        ? {
            name: user.name ?? "",
            email: user.email ?? "",
            mobile: user.mobile ?? "",
            role: user.role === "admin" ? "admin" : "user",
            profileImage: user.profileImage ?? "",
            imageTitle: user.imageTitle ?? "",
            imageAlt: user.imageAlt ?? "",
            imageCaption: user.imageCaption ?? "",
          }
        : emptyForm
    )
  }

  const setField = <K extends keyof UserFormValues>(
    key: K,
    value: UserFormValues[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const initials =
    form.name
      .trim()
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "U"

  const previewUrl =
    user?.profileImageUrl ??
    previewObjectUrl ??
    (form.profileImage || null)

  const handleFileSelect = async (file: File | undefined) => {
    if (!file) return
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file")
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
      const { storageId } = (await res.json()) as { storageId: Id<"_storage"> }
      setProfileImageId(storageId)
      setFileName(file.name)
      setPreviewObjectUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev)
        return URL.createObjectURL(file)
      })
      toast.success("Image uploaded")
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to upload image"
      )
    } finally {
      setUploading(false)
      if (fileInputRef.current) fileInputRef.current.value = ""
    }
  }

  const clearUpload = () => {
    setProfileImageId(null)
    setFileName(null)
    setPreviewObjectUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev)
      return null
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const parsed = userSchema.safeParse(form)
    if (!parsed.success) {
      const fieldErrors: FieldErrors = {}
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof UserFormValues
        if (!fieldErrors[key]) fieldErrors[key] = issue.message
      }
      setErrors(fieldErrors)
      return
    }

    if (!isEdit && !parsed.data.password) {
      setErrors({ password: "Password is required for new users" })
      return
    }

    setIsSubmitting(true)
    try {
      const data = parsed.data
      const payload = {
        name: data.name,
        email: data.email,
        role: data.role,
        mobile: data.mobile || undefined,
        profileImage: data.profileImage || undefined,
        imageTitle: data.imageTitle || "",
        imageAlt: data.imageAlt || "",
        imageCaption: data.imageCaption || "",
        password: data.password || undefined,
        ...(profileImageId ? { profileImageId } : {}),
      }

      if (isEdit && user) {
        const { password: _password, ...updatePayload } = payload
        await updateUser({ id: user._id, ...updatePayload })
        toast.success("User updated successfully")
      } else {
        await createUser(payload)
        toast.success("User created successfully")
      }
      onOpenChange(false)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save user")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 overflow-y-auto p-0 sm:max-w-2xl"
      >
        <SheetHeader className="border-b px-6 py-5">
          <SheetTitle className="text-lg font-semibold">
            {isEdit ? "Edit User" : "Add New User"}
          </SheetTitle>
          <SheetDescription>
            {isEdit
              ? "Update the user's profile details, photo and role."
              : "Create a new user account for the platform."}
          </SheetDescription>
        </SheetHeader>

        <form
          onSubmit={handleSubmit}
          className="flex flex-1 flex-col gap-6 px-6 py-6"
        >
          {/* Photo section */}
          <div className="space-y-3 rounded-lg border p-4">
            <Label>Profile photo</Label>
            <div className="flex items-center gap-4">
              <Avatar className="size-16 rounded-xl border">
                <AvatarImage
                  src={previewUrl ?? undefined}
                  alt={form.imageAlt || form.name}
                />
                <AvatarFallback className="rounded-xl bg-primary/10 font-semibold text-primary">
                  {initials}
                </AvatarFallback>
              </Avatar>

              <div className="flex flex-1 flex-col gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFileSelect(e.target.files?.[0])}
                />
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                  >
                    {uploading ? (
                      <LoaderCircle className="mr-2 size-4 animate-spin" />
                    ) : (
                      <Upload className="mr-2 size-4" />
                    )}
                    {uploading ? "Uploading..." : "Upload image"}
                  </Button>
                  {profileImageId && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={clearUpload}
                    >
                      <X className="mr-2 size-4" />
                      Remove
                    </Button>
                  )}
                </div>
                {fileName && (
                  <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <ImagePlus className="size-3.5" />
                    {fileName}
                  </p>
                )}
                {!profileImageId && (
                  <p className="text-xs text-muted-foreground">
                    or paste an image URL below
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="profileImage">Image URL</Label>
              <Input
                id="profileImage"
                type="url"
                placeholder="https://example.com/avatar.jpg"
                value={form.profileImage}
                onChange={(e) => setField("profileImage", e.target.value)}
                aria-invalid={!!errors.profileImage}
              />
              {errors.profileImage && (
                <p className="text-xs text-destructive">
                  {errors.profileImage}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input
                id="name"
                placeholder="John Doe"
                value={form.name}
                onChange={(e) => setField("name", e.target.value)}
                aria-invalid={!!errors.name}
              />
              {errors.name && (
                <p className="text-xs text-destructive">{errors.name}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="john@example.com"
                value={form.email}
                onChange={(e) => setField("email", e.target.value)}
                aria-invalid={!!errors.email}
              />
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="mobile">Phone number</Label>
              <Input
                id="mobile"
                type="tel"
                placeholder="+254 700 000 000"
                value={form.mobile}
                onChange={(e) => setField("mobile", e.target.value)}
                aria-invalid={!!errors.mobile}
              />
              {errors.mobile && (
                <p className="text-xs text-destructive">{errors.mobile}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Select
                value={form.role}
                onValueChange={(value) =>
                  setField("role", value as "admin" | "user")
                }
              >
                <SelectTrigger id="role" className="w-full">
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="user">User</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
              {errors.role && (
                <p className="text-xs text-destructive">{errors.role}</p>
              )}
            </div>

            {!isEdit && (
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Min. 8 characters"
                  autoComplete="new-password"
                  value={form.password}
                  onChange={(e) => setField("password", e.target.value)}
                  aria-invalid={!!errors.password}
                />
                {errors.password ? (
                  <p className="text-xs text-destructive">{errors.password}</p>
                ) : (
                  <p className="text-xs text-muted-foreground">
                    The new user signs in with this password.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* SEO metadata — all optional */}
          <div className="space-y-3 rounded-lg border border-dashed p-4">
            <div>
              <Label className="text-sm font-medium">
                Image SEO metadata
              </Label>
              <p className="text-xs text-muted-foreground">
                Optional title, alt text and caption for the profile photo.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="imageTitle">Image title</Label>
                <Input
                  id="imageTitle"
                  placeholder="Jane — Site Manager"
                  value={form.imageTitle}
                  onChange={(e) => setField("imageTitle", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="imageAlt">Alt text</Label>
                <Input
                  id="imageAlt"
                  placeholder="Portrait of Jane Doe"
                  value={form.imageAlt}
                  onChange={(e) => setField("imageAlt", e.target.value)}
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="imageCaption">Caption</Label>
                <Input
                  id="imageCaption"
                  placeholder="Jane on the Kilifi project site"
                  value={form.imageCaption}
                  onChange={(e) => setField("imageCaption", e.target.value)}
                />
              </div>
            </div>
          </div>

          <SheetFooter className="mt-auto gap-2 border-t px-0 pt-4 sm:flex-row">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1" disabled={isSubmitting}>
              {isSubmitting && (
                <LoaderCircle className="mr-2 size-4 animate-spin" />
              )}
              {isEdit ? "Save changes" : "Create user"}
            </Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  )
}
