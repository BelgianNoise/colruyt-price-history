"use client";

import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function StoreSync() {
  const router = useRouter();
  const { isSignedIn, getToken } = useAuth();

  useEffect(() => {
    if (!isSignedIn) return;
    async function sync() {
      const response = await fetch("/api/store/sync", {
        method: "POST",
        headers: { Authorization: `Bearer ${await getToken()}` },
      });
      if (response.ok && (await response.json()).changed) router.refresh();
    }
    // Without the store of the account, the one in the cookie still works.
    sync().catch(() => {});
  }, [isSignedIn, getToken, router]);

  return null;
}
