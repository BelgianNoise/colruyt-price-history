import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { MessagePage } from "@/components/message-page";
import { PillLink } from "@/components/pill-button";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("not-found-page");
  return { title: t("meta-title") };
}

export default function NotFound() {
  const t = useTranslations("not-found-page");
  return (
    <MessagePage title={t("title")} text={t("text")}>
      <PillLink href="/">{t("button")}</PillLink>
    </MessagePage>
  );
}
