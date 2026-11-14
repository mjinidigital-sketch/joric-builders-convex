'use client'

import { ReactNode, useEffect } from 'react'
import { Authenticated, ConvexReactClient, useConvexAuth, useMutation, useAction } from 'convex/react'
import { ConvexProviderWithClerk } from 'convex/react-clerk'
import { useAuth, useUser } from '@clerk/nextjs'
import { api } from '@/convex/_generated/api'

if (!process.env.NEXT_PUBLIC_CONVEX_URL) {
  throw new Error('Missing NEXT_PUBLIC_CONVEX_URL in your .env file')
}

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL)

export default function ConvexClientProvider({ children }: { children: ReactNode }) {
  return (
    <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
   <Authenticated><SyncUser/> </Authenticated>
   {children} </ConvexProviderWithClerk>
  )
}


function SyncUser() {
  const { isAuthenticated } = useConvexAuth();
  const { user } = useUser();
  const storeUser = useMutation(api.users.store);
  const syncUser = useAction(api.users.sync);

  const name = user?.fullName ?? undefined;
  const email = user?.primaryEmailAddress?.emailAddress ?? undefined;
  const profileImage = user?.imageUrl ?? undefined;
  const mobile = user?.primaryPhoneNumber?.phoneNumber ?? undefined;

  useEffect(() => {
    if (isAuthenticated && user) {
      storeUser({ name, email, profileImage, mobile });
      syncUser().catch((e) => console.error("Clerk user sync failed", e));
    }
  }, [isAuthenticated, user, name, email, profileImage, mobile, storeUser, syncUser]);

  return null;
}