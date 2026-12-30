import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { AccountSettings } from "@/components/account/account-settings";

export const ensureStatic = "navigation";
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("account");
  return { title: t("title"), robots: { index: false } };
}

export default async function AccountPage() {
  const t = await getTranslations("account");
  return (
    <>
      <section className="bg-brand">
        <div className="wrap pt-5 pb-8 sm:pt-6 sm:pb-10">
          <h1 className="text-5xl leading-display sm:text-7xl">{t("title")}</h1>
        </div>
      </section>
      <section className="min-h-150 bg-brand-soft">
        <div className="wrap py-6 sm:py-11">
          <AccountSettings />
        </div>
      </section>
    </>
  );
}
