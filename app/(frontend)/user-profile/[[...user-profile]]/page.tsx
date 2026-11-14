import { Suspense } from "react";
import { UserProfile } from "@clerk/nextjs";

export default function UserProfilePage() {
  return (
    <main className="flex min-h-screen items-start justify-center p-6 pt-16">
      <Suspense fallback={null}>
        <UserProfile />
      </Suspense>
    </main>
  );
}
