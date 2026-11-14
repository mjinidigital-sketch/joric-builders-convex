
"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Menu,
  ChevronDown,
  CircleUserRound,
  LogOut,
  ShieldCheck,
  LayoutDashboard,
  MessageSquare,
  Recycle,
  Package,
  LayoutGrid,
  Grid3x3,
  Factory,
  PaintRoller,
  Home,
  Building2,
  Layers,
  Warehouse,
  Waves,
  Construction,
  Sparkles,
  PanelsTopLeft,
  Search,
  Phone,
  type LucideIcon,
} from "lucide-react";

import { cn } from "cn";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { usePathname, useRouter } from "next/navigation";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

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
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { Button } from "@/components/ui/button";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { SignInButton, useAuth, useClerk } from "@clerk/nextjs";

// ============================================================
// TYPES
// ============================================================

interface MenuItem {
  title: string;
  url: string;
  description?: string;
  icon?: React.ReactNode;
  iconComponent?: LucideIcon;
  items?: MenuItem[];
}

interface Navbar35Props {
  className?: string;

  logo: {
    url: string;
    src: string;
    alt: string;
    title: string;
    className?: string;
  };

  menu?: MenuItem[];

  auth: {
    login: {
      title: string;
      url: string;
    };
    signup: {
      title: string;
      url: string;
    };
  };
}

// ============================================================
// SERVICE ICONS
// ============================================================

const SERVICE_ICONS: Record<string, LucideIcon> = {
  "bio-digesters": Recycle,
  "building-materials-supply": Package,
  "cabros-and-pavers": LayoutGrid,
  "concrete-fiber-mesh": Grid3x3,
  "concrete-poles": Factory,
  "interior-finishing": PaintRoller,
  "mansion-design": Home,
  "modern-apartment-design": Building2,
  "prestressed-beams-and-blocks": Layers,
  roofing: Warehouse,
  "swimming-pools": Waves,
  "t-beams-and-materials": Construction,
  "terrazzo-floors": Sparkles,
  "wall-panels": PanelsTopLeft,
};

// ============================================================
// DEFAULT PROPERTIES
// ============================================================

const defaultProps: Navbar35Props = {
  logo: {
    url: "https://joricbuilders.co.ke",
    src: "/logo.png",
    alt: "Joric Builders logo",
    title: "Joric Builders",
  },

  auth: {
    login: {
      title: "Login",
      url: "#",
    },
    signup: {
      title: "Sign up",
      url: "#",
    },
  },
};

// ============================================================
// NAVBAR
// ============================================================

const Navbar35 = ({ className, ...props }: Partial<Navbar35Props>) => {
  const { isSignedIn } = useAuth();

  const pathname = usePathname();

  const services = useQuery(api.services.listPublished, {
    limit: 100,
  });

  const { logo, auth } = {
    ...defaultProps,
    ...props,
  };

  // ==========================================================
  // ACTIVE ROUTE DETECTION
  // ==========================================================

  const isActive = (url: string) => {
    if (url === "/") {
      return pathname === "/";
    }

    return pathname === url || pathname.startsWith(`${url}/`);
  };

  const menu: MenuItem[] = props.menu ?? [
    {
      title: "Home",
      url: "/",
    },
    {
      title: "Services",
      url: "/services",
      items: [
        {
          title: "All Services",
          url: "/services",
        },
        ...(services ?? []).map((service) => ({
          title: service.title,
          url: `/services/${service.slug}`,
          iconComponent: SERVICE_ICONS[service.slug],
        })),
      ],
    },
    {
      title: "Projects",
      url: "/projects",
    },
    {
      title: "Articles",
      url: "/articles",
    },
  ];

  return (
    <section
      className={cn(
        "sticky top-0 z-[100] w-full border-b border-border/60 bg-background py-2",
        className
      )}
    >
      <div className="container max-w-full">

        {/* ====================================================
            DESKTOP NAVIGATION
        ==================================================== */}

        <nav className="hidden w-full items-center justify-between gap-6 py-2 pointer-events-auto lg:flex">

          {/* COMPANY LOGO */}
          <Link
            href={logo.url}
            aria-label="Joric Builders home"
            className="flex shrink-0 items-center gap-2"
          >
            <Image
              src={logo.src}
              width={160}
              height={64}
              priority
              alt={logo.alt}
              className={cn(
                "max-h-14 w-auto object-contain",
                logo.className
              )}
            />

            <div className="min-w-0">
              <p className="text-2xl font-extrabold tracking-tighter">
                Joric
                <span className="text-brand-accent"> Builders</span>
              </p>

              <hr className="border-brand-accent" />

              <p className="text-xs font-medium text-muted-foreground">
                Everything you need to build
              </p>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION LINKS */}
          <div className="flex items-center gap-6 pointer-events-auto">
            {[
              {
                title: "Home",
                url: "/",
              },
              {
                title: "Services",
                url: "/services",
              },
              {
                title: "Projects",
                url: "/projects",
              },
              {
                title: "Articles",
                url: "/articles",
              },
            ].map((item) => {
              const active = isActive(item.url);

              return (
                <Link
                  key={item.url}
                  href={item.url}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative py-2 text-sm font-medium transition-colors hover:text-brand-accent",
                    active && "font-semibold text-brand-accent"
                  )}
                >
                  {item.title}

                  {active && (
                    <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-brand-accent" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* RIGHT SIDE ACTIONS */}
          <div className="flex shrink-0 items-center gap-3 pointer-events-auto">

            {/* SEARCH */}
            <Link
              href="/search"
              aria-label="Search"
              aria-current={isActive("/search") ? "page" : undefined}
              className={cn(
                "inline-flex size-9 items-center justify-center rounded-md transition-colors hover:bg-muted hover:text-brand-accent",
                isActive("/search")
                  ? "bg-brand-accent/10 text-brand-accent"
                  : "text-muted-foreground"
              )}
            >
              <Search className="size-5" />
            </Link>

            {/* AUTHENTICATION */}
            {isSignedIn ? (
              <UserMenu />
            ) : (
              <Link
                href={auth.signup.url}
                className="inline-flex items-center justify-center rounded-md border border-border bg-background px-4 py-2 text-sm font-medium transition-colors hover:border-brand-accent hover:bg-brand-accent/5 hover:text-brand-accent"
              >
                Sign in
              </Link>
            )}

            {/* CONTACT US */}
            <Link
              href={auth.signup.url}
              className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Contact Us
            </Link>
          </div>
        </nav>

        {/* ====================================================
            MOBILE NAVIGATION
        ==================================================== */}

        <div className="flex items-center justify-between lg:hidden">

          {/* MOBILE LOGO */}
          <Link
            href={logo.url}
            aria-label="Joric Builders home"
            className="flex min-w-0 items-center gap-2"
          >
            <Image
              src={logo.src}
              width={120}
              height={48}
              priority
              alt={logo.alt}
              className={cn(
                "max-h-9 w-auto shrink-0 object-contain",
                logo.className
              )}
            />

            <p className="truncate text-xl font-bold tracking-tighter">
              Joric
              <span className="text-brand-accent"> Builders</span>
            </p>
          </Link>

          {/* MOBILE MENU TRIGGER */}
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Open navigation menu"
                  className="size-10 shrink-0 border-brand-accent/40 transition-colors hover:border-brand-accent hover:bg-brand-accent/5 hover:text-brand-accent"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>

            <SheetContent
              side="right"
              className="flex w-[min(88vw,400px)] flex-col gap-0 overflow-y-auto p-0"
            >

              {/* MOBILE HEADER */}
              <SheetHeader className="border-b px-5 py-5 text-left">
                <SheetTitle>
                  <Link
                    href={logo.url}
                    className="flex items-center gap-2"
                  >
                    <Image
                      src={logo.src}
                      width={120}
                      height={48}
                      alt={logo.alt}
                      className={cn(
                        "max-h-9 w-auto object-contain",
                        logo.className
                      )}
                    />

                    <span className="text-lg font-bold tracking-tight">
                      Joric
                      <span className="text-brand-accent"> Builders</span>
                    </span>
                  </Link>
                </SheetTitle>

                <p className="text-xs font-medium text-muted-foreground">
                  Explore our website
                </p>
              </SheetHeader>

              {/* MOBILE NAVIGATION CONTENT */}
              <div className="flex flex-1 flex-col px-5 py-5">

                {/* MOBILE SEARCH */}
                <Link
                  href="/search"
                  aria-label="Search"
                  aria-current={isActive("/search") ? "page" : undefined}
                  className={cn(
                    "flex size-10 items-center justify-center rounded-lg transition-colors hover:bg-brand-accent/10 hover:text-brand-accent",
                    isActive("/search")
                      ? "bg-brand-accent/10 text-brand-accent"
                      : "text-muted-foreground"
                  )}
                >
                  <Search className="size-5" />
                </Link>

                {/* MOBILE MENU ITEMS */}
                <Accordion className="mt-4 w-full space-y-1">
                  {menu.map((item) =>
                    renderMobileMenuItem(item, pathname)
                  )}
                </Accordion>

                {/* AUTHENTICATION */}
                <div className="mt-auto space-y-4 border-t pt-6">

                  {isSignedIn ? (
                    <div className="space-y-3">
                      <UserMenu mobile />
                    </div>
                  ) : (
                    <SignInButton mode="modal">
                      <Button
                        variant="outline"
                        className="h-11 w-full"
                      >
                        Sign in
                      </Button>
                    </SignInButton>
                  )}

                  <Button
                    render={<Link href={auth.signup.url} />}
                    className="h-11 w-full"
                  >
                    Contact Us
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </section>
  );
};

// ============================================================
// MOBILE MENU ITEM RENDERER
// ============================================================

const renderMobileMenuItem = (
  item: MenuItem,
  pathname: string
) => {
  const active =
    item.url === "/"
      ? pathname === "/"
      : pathname === item.url ||
        pathname.startsWith(`${item.url}/`);

  if (item.items?.length) {
    const hasActiveChild = item.items.some((subItem) => {
      if (subItem.url === "/") {
        return pathname === "/";
      }

      return (
        pathname === subItem.url ||
        pathname.startsWith(`${subItem.url}/`)
      );
    });

    return (
      <AccordionItem
        key={item.title}
        value={item.title}
        className="border-b border-border/60"
      >
        <AccordionTrigger
          className={cn(
            "min-h-12 py-3 text-sm font-bold hover:no-underline [&>svg]:size-4 [&>svg]:shrink-0",
            active || hasActiveChild
              ? "text-brand-accent"
              : "text-foreground"
          )}
        >
          {item.title}
        </AccordionTrigger>

        <AccordionContent className="pb-3 pt-1">
          <div className="flex flex-col gap-1 border-l-2 border-brand-accent/30 pl-3">
            {item.items.map((subItem) => (
              <SubMenuLink
                key={subItem.title}
                item={subItem}
                pathname={pathname}
              />
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>
    );
  }

  return (
    <Link
      key={item.title}
      href={item.url}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex min-h-12 items-center border-b border-border/60 py-3 text-sm font-medium transition-colors hover:text-brand-accent",
        active && "font-bold text-brand-accent"
      )}
    >
      {item.title}
    </Link>
  );
};

// ============================================================
// SUBMENU LINK
// ============================================================

const SubMenuLink = ({
  item,
  pathname = "",
}: {
  item: MenuItem;
  pathname?: string;
}) => {
  const Icon = item.iconComponent;

  const active =
    item.url === "/"
      ? pathname === "/"
      : pathname === item.url ||
        pathname.startsWith(`${item.url}/`);

  return (
    <Link
      href={item.url}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group flex w-full min-w-0 items-center gap-3 rounded-lg px-3 py-2.5 text-left no-underline outline-none transition-colors",
        active
          ? "bg-brand-accent/10 text-brand-accent"
          : "hover:bg-primary/5"
      )}
    >
      {(Icon || item.icon) && (
        <span
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-200",
            active
              ? "bg-brand-accent text-white"
              : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground"
          )}
        >
          {Icon ? (
            <Icon className="size-4" />
          ) : (
            item.icon
          )}
        </span>
      )}

      <span className="min-w-0 flex-1">
        <span
          className={cn(
            "block truncate text-[13px] font-semibold leading-snug transition-colors",
            active
              ? "text-brand-accent"
              : "text-foreground group-hover:text-primary"
          )}
        >
          {item.title}
        </span>

        {item.description && (
          <span className="mt-0.5 block truncate text-xs leading-relaxed text-muted-foreground">
            {item.description}
          </span>
        )}
      </span>

      <ChevronDown
        className={cn(
          "size-3.5 shrink-0 -rotate-90 transition-all duration-200 group-hover:translate-x-0.5",
          active
            ? "text-brand-accent opacity-100"
            : "text-muted-foreground/50 opacity-0 group-hover:opacity-100"
        )}
      />
    </Link>
  );
};

// ============================================================
// USER MENU
// ============================================================

const UserMenu = ({
  mobile = false,
}: {
  mobile?: boolean;
}) => {
  const convexUser = useQuery(api.users.current);

  const { signOut, openUserProfile } = useClerk();

  const router = useRouter();

  const name = convexUser?.name?.trim() || "Account";
  const email = convexUser?.email ?? "";
  const role = convexUser?.role;

  const isAdmin = role === "admin";

  const initials =
    name
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "U";

  // ==========================================================
  // AVATAR
  // ==========================================================

  const avatar = (
    <Avatar className="size-9 shrink-0 rounded-full border">
      <AvatarImage
        src={convexUser?.profileImage ?? undefined}
        alt={name}
        className="object-cover"
      />

      <AvatarFallback className="rounded-full bg-primary/10 text-xs font-semibold text-primary">
        {initials}
      </AvatarFallback>
    </Avatar>
  );

  // ==========================================================
  // SIGN OUT
  // ==========================================================

  const handleSignOut = () =>
    signOut(() => router.push("/"));

  // ==========================================================
  // MOBILE USER MENU
  // ==========================================================

  if (mobile) {
    return (
      <div className="space-y-3 rounded-xl border bg-muted/30 p-4">

        {/* USER INFORMATION */}
        <div className="flex items-center gap-3">
          {avatar}

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">
              {name}
            </p>

            <p className="truncate text-xs text-muted-foreground">
              {email}
            </p>
          </div>

          {role && (
            <Badge variant="secondary" className="capitalize">
              {role}
            </Badge>
          )}
        </div>

        {/* USER ACTIONS */}
        <div className="grid gap-2">

          <Button
            variant="outline"
            className="h-10 w-full"
            onClick={() => openUserProfile()}
          >
            <CircleUserRound className="size-4" />
            Account
          </Button>

          <Button
            variant="outline"
            className="h-10 w-full"
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent("open-chat-popup")
              )
            }
          >
            <MessageSquare className="size-4" />
            Messages
          </Button>

          {isAdmin && (
            <Button
              className="h-10 w-full"
              onClick={() => router.push("/admin")}
            >
              <LayoutDashboard className="size-4" />
              Admin dashboard
            </Button>
          )}

          <Button
            variant="outline"
            className="h-10 w-full text-destructive hover:text-destructive"
            onClick={handleSignOut}
          >
            <LogOut className="size-4" />
            Log out
          </Button>
        </div>
      </div>
    );
  }

  // ==========================================================
  // DESKTOP USER DROPDOWN
  // ==========================================================

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            className="h-10 gap-2 rounded-full py-1 pl-1 pr-3"
          />
        }
      >
        {avatar}

        <span className="hidden max-w-32 truncate text-sm font-medium lg:inline">
          {name}
        </span>

        <ChevronDown className="size-4 text-muted-foreground" />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-64 rounded-xl p-1.5"
      >
        {/* USER PROFILE */}
        <DropdownMenuGroup>
          <DropdownMenuLabel className="p-2 font-normal">
            <div className="flex items-center gap-3">

              <Avatar className="size-10 shrink-0 rounded-full border">
                <AvatarImage
                  src={convexUser?.profileImage ?? undefined}
                  alt={name}
                  className="object-cover"
                />

                <AvatarFallback className="rounded-full bg-primary/10 font-semibold text-primary">
                  {initials}
                </AvatarFallback>
              </Avatar>

              <div className="grid min-w-0 flex-1 gap-0.5">

                <span className="flex items-center gap-1.5">
                  <span className="truncate text-sm font-semibold">
                    {name}
                  </span>

                  {isAdmin && (
                    <Badge variant="secondary" className="gap-1">
                      <ShieldCheck className="size-3" />
                      Admin
                    </Badge>
                  )}
                </span>

                <span className="truncate text-xs text-muted-foreground">
                  {email}
                </span>

                {role && (
                  <span className="text-[11px] capitalize text-muted-foreground">
                    {role}
                  </span>
                )}
              </div>
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        {/* ACCOUNT ACTIONS */}
        <DropdownMenuGroup>

          <DropdownMenuItem
            onClick={() => openUserProfile()}
            className="cursor-pointer gap-2 rounded-lg py-2.5"
          >
            <CircleUserRound className="size-4" />
            <span className="font-medium">Account</span>
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent("open-chat-popup")
              )
            }
            className="cursor-pointer gap-2 rounded-lg py-2.5"
          >
            <MessageSquare className="size-4" />
            <span className="font-medium">Messages</span>
          </DropdownMenuItem>

          {isAdmin && (
            <DropdownMenuItem
              onClick={() => router.push("/admin")}
              className="cursor-pointer gap-2 rounded-lg py-2.5"
            >
              <LayoutDashboard className="size-4" />
              <span className="font-medium">
                Admin dashboard
              </span>
            </DropdownMenuItem>
          )}
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        {/* LOG OUT */}
        <DropdownMenuItem
          onClick={handleSignOut}
          className="cursor-pointer gap-2 rounded-lg py-2.5 text-destructive focus:bg-destructive/10 focus:text-destructive"
        >
          <LogOut className="size-4" />
          <span className="font-medium">Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export { Navbar35 };
