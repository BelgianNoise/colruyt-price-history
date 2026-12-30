"use client";

import { RedirectToSignIn, Show, UserProfile } from "@clerk/nextjs";
import { ACCOUNT_SETTINGS_STYLE } from "@/lib/account-style";

export function AccountSettings() {
  return (
    <Show when="signed-in" fallback={<RedirectToSignIn />}>
      <UserProfile routing="hash" appearance={ACCOUNT_SETTINGS_STYLE} />
    </Show>
  );
}
