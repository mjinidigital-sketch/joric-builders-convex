"use client"

import * as React from "react"

import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { LayoutDashboardIcon, MessageSquareIcon, Building2Icon, FolderOpenIcon, NewspaperIcon, UsersIcon, CircleHelpIcon, SearchIcon, GlobeIcon, ChevronsUpDownIcon, CircleUserRoundIcon, HandshakeIcon } from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import { useClerk } from "@clerk/nextjs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const data = {
  navMain: [
    {
      title: "Dashboard",
      url: "/admin",
      icon: <LayoutDashboardIcon />,
    },
    {
      title: "Documents",
      url: "#",
      icon: <FolderOpenIcon />,
      items: [
        { title: "Quotations", url: "/admin/documents/quotations" },
        { title: "Invoices", url: "/admin/documents/invoices" },
        { title: "Payments", url: "/admin/payments" },
        { title: "Receipts", url: "/admin/documents/receipts" },
        { title: "Contracts", url: "/admin/documents/contracts" },
        { title: "Bill of Quantities", url: "/admin/documents/boq" },
        { title: "Architectural Drawings", url: "/admin/documents/designs" },
        { title: "Floor Plans", url: "/admin/documents/floor-plans" },
        { title: "Site Documents", url: "/admin/documents/files" },
      ],
    },
    {
      title: "Clients",
      url: "/admin/clients",
      icon: <HandshakeIcon />,
    },
    {
      title: "Content",
      url: "#",
      icon: <NewspaperIcon />,
      items: [
        { title: "Services", url: "/admin/services" },
        { title: "Projects", url: "/admin/projects" },
        { title: "Posts", url: "/admin/posts" },
      ],
    },
    {
      title: "Users",
      url: "/admin/users",
      icon: <UsersIcon />,
    },
    {
      title: "Chat Messages",
      url: "/admin/chats",
      icon: <MessageSquareIcon />,
    },
    {
      title: "Organization Settings",
      url: "/admin/organization-settings",
      icon: <Building2Icon />,
    },
  ],
  navSecondary: [
    {
      title: "Website",
      url: "/",
      icon: <GlobeIcon />,
    },
    {
      title: "Get Help",
      url: "#",
      icon: <CircleHelpIcon />,
    },
    {
      title: "Search",
      url: "#",
      icon: <SearchIcon />,
    },
  ],
}
export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const convexUser = useQuery(api.users.current);
  const { openUserProfile } = useClerk();
  const router = useRouter();
  const isAdmin = convexUser?.role === "admin";

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <SidebarMenuButton
                    size="lg"
                    className="data-[slot=sidebar-menu-button]:h-12 data-[slot=sidebar-menu-button]:p-1.5! data-[slot=sidebar-menu-button]:transition-all"
                  />
                }
              >
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <Image
                    src="/logo.png"
                    alt="Joric Builders Logo"
                    width={32}
                    height={32}
                    className="object-contain"
                    priority
                  />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate text-xl font-semibold tracking-tight text-sidebar-foreground">
                    Joric <span className="text-accent">Builders</span>
                  </span>
                  <span className="truncate text-xs text-muted-foreground">
                    Construction System
                  </span>
                </div>
                <ChevronsUpDownIcon className="ml-auto size-4 text-muted-foreground" />
              </DropdownMenuTrigger>

              <DropdownMenuContent
                className="w-56 rounded-xl"
                side="bottom"
                align="start"
                sideOffset={4}
              >
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="text-xs text-muted-foreground">
                    Workspace
                  </DropdownMenuLabel>
                  <DropdownMenuItem
                    onClick={() => router.push("/")}
                    className="cursor-pointer gap-2"
                  >
                    <GlobeIcon className="size-4" />
                    Website
                  </DropdownMenuItem>
                  {isAdmin && (
                    <DropdownMenuItem
                      onClick={() => router.push("/admin")}
                      className="cursor-pointer gap-2"
                    >
                      <LayoutDashboardIcon className="size-4" />
                      Admin dashboard
                    </DropdownMenuItem>
                  )}
                </DropdownMenuGroup>

                <DropdownMenuSeparator />

                <DropdownMenuGroup>
                  <DropdownMenuItem
                    onClick={() => openUserProfile()}
                    className="cursor-pointer gap-2"
                  >
                    <CircleUserRoundIcon className="size-4" />
                    Account
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  )
}
