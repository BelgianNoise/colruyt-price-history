"use client";

import { useAuth } from "@clerk/nextjs";
import { useTranslations } from "next-intl";
import { AccountMenu } from "@/components/account/account-menu";
import { useLoginPanel } from "@/components/account/use-login-panel";
import { Button } from "@/components/shadcn/button";
import { cn } from "@/lib/utils";

export function AccountButton() {
  const t = useTranslations("account");
  const { isLoaded, isSignedIn } = useAuth();
  const openLoginPanel = useLoginPanel();
  if (isSignedIn) return <AccountMenu />;
  return (
    <Button
      variant="link"
      onClick={openLoginPanel}
      className={cn(
        "hidden h-auto min-h-11 px-0 text-xl font-bold sm:inline-flex",
        !isLoaded && "invisible",
      )}
    >
      {t("log-in")}
    </Button>
  );
}
