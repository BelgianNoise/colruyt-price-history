import type { Metadata } from "next";
import { PlusIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ExampleListCard } from "@/components/example-list-card";
import { PillLink } from "@/components/pill-button";
import { Podium } from "@/components/podium";
import { ProductSection } from "@/components/product-section";
import { SearchForm } from "@/components/search-form";
import { countDeals, getBiggestDeals, getNewDeals } from "@/lib/deals";
import { getStoreOrDefault } from "@/lib/stores";

export const ensureStatic = "navigation";
export const instant = false;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function LandingPage({ params }: PageProps<"/[store]">) {
  const t = await getTranslations("landing-page");
  const { id: storeId } = await getStoreOrDefault((await params).store);
  const [biggestDeals, dealCount, newDeals] = await Promise.all([
    getBiggestDeals(storeId, 12),
    countDeals(storeId),
    getNewDeals(storeId, 6),
  ]);
  const podium = biggestDeals.slice(0, 3);
  const otherDeals = biggestDeals.slice(3);

  return (
    <>
      <section className="bg-brand">
        <div className="wrap grid items-end gap-x-14 gap-y-9 pt-6 lg:grid-cols-2">
          <div className="self-center lg:pb-12">
            <h1 className="text-3xl lg:text-5xl xl:text-7xl leading-display">
              {t("title")}
            </h1>
            <p className="mt-5 mb-6 max-w-xl text-xl leading-snug sm:text-2xl">
              {t("intro")}
            </p>
            <SearchForm />
          </div>
          {podium.length > 0 && <Podium deals={podium} />}
        </div>
      </section>

      {newDeals && (
        <ProductSection
          heading={{
            title: t("new-deals.title"),
            subtitle: t("new-deals.subtitle", {
              since: new Date(newDeals.since),
            }),
            linkLabel: t("new-deals.link", { count: newDeals.count }),
            href: "/promos?view=new",
          }}
          layout="grid-rows"
          products={newDeals.deals}
        />
      )}

      <section className="bg-brand-soft">
        <div className="wrap grid grid-cols-1 items-center gap-x-16 gap-y-9 py-12 sm:py-16 lg:grid-cols-2">
          <div>
            <h2 className="text-5xl sm:text-6xl">{t("lists.title")}</h2>
            <p className="mt-4 mb-6 max-w-xl text-xl sm:text-2xl">
              {t("lists.text")}
            </p>
            <PillLink href="/lijstjes">
              <PlusIcon />
              {t("lists.button")}
            </PillLink>
          </div>
          <ExampleListCard />
        </div>
      </section>

      <ProductSection
        heading={{
          title: t("biggest-deals.title"),
          subtitle: t("biggest-deals.subtitle"),
          linkLabel: t("biggest-deals.link", { count: dealCount }),
          href: "/promos",
        }}
        layout="horizontal-scrolling-cards"
        products={otherDeals}
        className="sm:pb-20"
      />
    </>
  );
}
