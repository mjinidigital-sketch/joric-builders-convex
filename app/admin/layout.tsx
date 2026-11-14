// app/admin/layout.tsx
"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useConvexAuth } from "convex/react";

import { ThemeProvider } from "@/components/theme-provider";
import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { IsAdmin } from "@/components/IsAdmin";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import Link from "next/link";
import { LoaderCircle } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isLoading, isAuthenticated } = useConvexAuth();

  // Redirect if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/sign-in");
    }
  }, [isLoading, isAuthenticated, router]);

  if (!isLoading && !isAuthenticated) {
    return null;
  }

 // Auth loading state
if (isLoading) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background">
      <div className="flex size-12 items-center justify-center rounded-xl border bg-accent shadow-sm">
        <LoaderCircle className="size-6 animate-spin text-primary" />
      </div>

      <div className="space-y-1 text-center">
        <p className="text-sm font-semibold tracking-tight">
          Loading your account
        </p>
        <p className="text-xs text-muted-foreground">
          Please wait while we verify your session...
        </p>
      </div>
    </div>
  );
}

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {/* IsAdmin handles role check + fallback */}
      <IsAdmin
        fallback={
          <div className="flex h-screen items-center justify-center gap-4">
          <p className="">Access Denied. Redirect to  </p>   <Button><Link href='/'>Home</Link></Button>
          </div>
        }
      >
        <SidebarProvider
          style={
            {
              "--sidebar-width": "calc(var(--spacing) * 72)",
              "--header-height": "calc(var(--spacing) * 12)",
            } as React.CSSProperties
          }
        >
          <AppSidebar variant="inset" />
          <SidebarInset>
            <SiteHeader />
            {children}
          </SidebarInset>
          <Toaster />
        </SidebarProvider>
      </IsAdmin>
    </ThemeProvider>
  );
}