"use client";

import { useTranslations } from "next-intl";
import { MessagePage } from "@/components/message-page";
import { PillButton } from "@/components/pill-button";

export default function ErrorPage({ reset }: { reset: () => void }) {
  const t = useTranslations("error-page");
  return (
    <MessagePage title={t("title")} text={t("text")}>
      <PillButton onClick={reset}>{t("button")}</PillButton>
    </MessagePage>
  );
}
