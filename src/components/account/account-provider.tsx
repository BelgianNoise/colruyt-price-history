"use client";

import { ClerkProvider } from "@clerk/nextjs";
import { nlBE } from "@clerk/localizations/nl-BE";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { ACCOUNT_STYLE } from "@/lib/account-style";
import { LOGIN_PATH } from "@/lib/site";

export function AccountProvider({ children }: { children: ReactNode }) {
  const t = useTranslations("account");
  return (
    <ClerkProvider
      signInUrl={LOGIN_PATH}
      signUpUrl={LOGIN_PATH}
      appearance={ACCOUNT_STYLE}
      localization={{
        ...nlBE,
        formFieldInputPlaceholder__emailAddress: t("email-placeholder"),
        signIn: {
          ...nlBE.signIn,
          start: {
            ...nlBE.signIn?.start,
            titleCombined: t("log-in"),
            subtitleCombined: t("log-in-reason"),
          },
          emailCode: {
            ...nlBE.signIn?.emailCode,
            subtitle: t("code-sent"),
          },
        },
        signUp: {
          ...nlBE.signUp,
          emailCode: {
            ...nlBE.signUp?.emailCode,
            subtitle: t("code-sent"),
          },
        },
        userProfile: {
          ...nlBE.userProfile,
          start: {
            ...nlBE.userProfile?.start,
            headerTitle__account: t("profile"),
          },
        },
      }}
    >
      {children}
    </ClerkProvider>
  );
}
