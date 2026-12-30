import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export const ensureStatic = "navigation";
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("lists-page");
  return { title: t("title"), robots: { index: false } };
}

export default async function ListsPage() {
  const t = await getTranslations("lists-page");
  return (
    <section className="min-h-120 bg-brand">
      <div className="wrap pt-5 pb-8 sm:pt-6 sm:pb-10">
        <h1 className="text-5xl leading-display sm:text-7xl">{t("title")}</h1>
        <p className="mt-4 max-w-2xl text-xl sm:text-2xl">{t("coming-soon")}</p>
      </div>
    </section>
  );
}
