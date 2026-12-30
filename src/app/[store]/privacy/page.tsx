import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { ACCOUNT_PATH, CONTACT_EMAIL } from "@/lib/site";

export const ensureStatic = "navigation";
export const instant = false;

const SECTIONS = [
  "without-account",
  "with-account",
  "companies",
  "your-data",
] as const;

const LINK = "font-bold text-brand-text hover:underline";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("privacy-page");
  return {
    title: t("title"),
    description: t("intro"),
    alternates: { canonical: "/privacy" },
  };
}

export default async function PrivacyPage() {
  const t = await getTranslations("privacy-page");
  return (
    <>
      <section className="bg-brand">
        <div className="wrap pt-5 pb-8 sm:pt-6 sm:pb-10">
          <h1 className="text-5xl leading-display sm:text-7xl">{t("title")}</h1>
          <p className="mt-4 max-w-2xl text-xl sm:text-2xl">{t("intro")}</p>
        </div>
      </section>
      <div className="wrap space-y-10 py-10 sm:space-y-12 sm:py-14">
        {SECTIONS.map((section) => (
          <section key={section} className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl">{t(`${section}.title`)}</h2>
            {t.rich(`${section}.text`, {
              p: (text) => <p className="mt-4 sm:text-xl">{text}</p>,
              b: (text) => <strong>{text}</strong>,
              account: (text) => (
                <Link href={ACCOUNT_PATH} className={LINK}>
                  {text}
                </Link>
              ),
              email: () => (
                <a href={`mailto:${CONTACT_EMAIL}`} className={LINK}>
                  {CONTACT_EMAIL}
                </a>
              ),
            })}
          </section>
        ))}
        <p className="text-muted-foreground">
          {t("last-changed", { day: new Date("2026-12-30") })}
        </p>
      </div>
    </>
  );
}
