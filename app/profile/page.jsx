"use client";

import { useSession } from "next-auth/react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function MyProfileRedirect() {
  const router = useRouter();
  const { data: session } = useSession();

  useEffect(() => {
    if (session?.user?.id) {
      router.push(`/profile/${session.user.id}`);
    }
  }, [session, router]);

  return null;
}
