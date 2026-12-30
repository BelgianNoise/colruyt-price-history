"use client";

import { useClerk } from "@clerk/nextjs";
import { LOGIN_PANEL_STYLE } from "@/lib/account-style";

export function useLoginPanel() {
  const { openSignIn } = useClerk();
  return () => openSignIn({ withSignUp: true, appearance: LOGIN_PANEL_STYLE });
}
