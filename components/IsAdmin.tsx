// components/IsAdmin.tsx
"use client";

import { useUser } from "@clerk/nextjs";

interface IsAdminProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function IsAdmin({ children, fallback = null }: IsAdminProps) {
  const { user, isLoaded } = useUser();

  // Still loading
  if (!isLoaded) return null;

  // Check role from Clerk's publicMetadata
  const isAdmin = user?.publicMetadata?.role === "admin";

  // Not admin
  if (!isAdmin) return <>{fallback}</>;

  // ✅ Is admin
  return <>{children}</>;
}