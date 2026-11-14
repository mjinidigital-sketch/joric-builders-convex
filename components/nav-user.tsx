"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useClerk } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

import {
  Ellipsis,
  LogOut,
  ShieldCheck,
  CircleUserRoundIcon,
} from "lucide-react";

export function NavUser() {
  const { isMobile } = useSidebar();
  const user = useQuery(api.users.current);
  const { signOut, openUserProfile } = useClerk();
  const router = useRouter();

  if (!user) return null;

  const initials =
    user.name
      ?.trim()
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "U";

  const isAdmin = user.role === "admin";

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger >
            <SidebarMenuButton
              size="lg"
              className="group h-14 rounded-xl border border-transparent px-2 transition-colors hover:border-border hover:bg-muted/70 data-[popup-open]:border-border data-[popup-open]:bg-muted"
            >
              <Avatar className="size-9 rounded-xl border shadow-sm">
                <AvatarImage
                  src={user.profileImage ?? undefined}
                  alt={user.name ?? "User"}
                  className="object-cover"
                />
                <AvatarFallback className="rounded-xl bg-primary/10 text-xs font-semibold text-primary">
                  {initials}
                </AvatarFallback>
              </Avatar>

              <div className="grid min-w-0 flex-1 text-left leading-tight">
                <span className="truncate text-sm font-semibold">
                  {user.name || "User"}
                </span>
                <span className="truncate text-xs text-muted-foreground">
                  {user.email}
                </span>
              </div>

              <Ellipsis className="ml-auto size-4 shrink-0 text-muted-foreground" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            className="w-64 rounded-xl p-1.5 shadow-lg"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={8}
          >
            {/* User Profile Header */}
            <DropdownMenuGroup>
              <DropdownMenuLabel className="p-2 font-normal">
                <div className="flex items-center gap-3">
                  <Avatar className="size-10 rounded-xl border">
                    <AvatarImage
                      src={user.profileImage ?? undefined}
                      alt={user.name ?? "User"}
                      className="object-cover"
                    />
                    <AvatarFallback className="rounded-xl bg-primary/10 font-semibold text-primary">
                      {initials}
                    </AvatarFallback>
                  </Avatar>

                  <div className="grid min-w-0 flex-1 gap-1">
                    <span className="truncate text-sm font-semibold text-foreground">
                      {user.name || "User"}
                    </span>
                    <span className="truncate text-xs text-muted-foreground">
                      {user.email}
                    </span>
                  </div>
                </div>
              </DropdownMenuLabel>
            </DropdownMenuGroup>

            <DropdownMenuSeparator />

            {/* Account Details */}
            <DropdownMenuGroup>
              {isAdmin && (
                <DropdownMenuLabel className="flex items-center justify-between px-2 py-2 font-normal">
                  <span className="text-xs text-muted-foreground">
                    Account role
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-primary/10 px-2 py-1 text-[11px] font-semibold capitalize text-primary">
                    <ShieldCheck className="size-3" />
                    {user.role}
                  </span>
                </DropdownMenuLabel>
              )}

              {user.mobile && (
                <DropdownMenuLabel className="flex items-center justify-between px-2 py-2 font-normal">
                  <span className="text-xs text-muted-foreground">Phone</span>
                  <span className="text-xs font-medium text-foreground">
                    {user.mobile}
                  </span>
                </DropdownMenuLabel>
              )}

              {/* ✅ Fixed — single DropdownMenuItem, no nesting */}
              <DropdownMenuItem
                onClick={() => openUserProfile()}
                className="cursor-pointer gap-2 rounded-lg py-2.5"
              >
                <CircleUserRoundIcon className="size-4" />
                <span className="font-medium">Account</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>

            <DropdownMenuSeparator />

            {/* Logout */}
            <DropdownMenuGroup>
              <DropdownMenuItem
                onClick={() => signOut(() => router.push("/sign-in"))}
                className="cursor-pointer gap-2 rounded-lg py-2.5 text-destructive focus:bg-destructive/10 focus:text-destructive"
              >
                <LogOut className="size-4" />
                <span className="font-medium">Log out</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}