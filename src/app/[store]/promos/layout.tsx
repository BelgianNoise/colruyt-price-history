import { getTranslations } from "next-intl/server";
import { KeepFocus } from "@/components/product-filters/keep-focus";
import { SearchField } from "@/components/product-filters/search-field";
import { PromoTabs } from "@/components/promos/promo-tabs";
import { PromosContent } from "@/components/promos/promos-content";
import { countDeals, getNewDealsPeriod } from "@/lib/deals";
import { getStoreOrDefault } from "@/lib/stores";

// The search field and tabs are here because the page below is replaced by
// another one whenever a filter changes.
export default async function PromosLayout({
  children,
  params,
}: LayoutProps<"/[store]/promos">) {
  const t = await getTranslations("promos-page");
  const store = await getStoreOrDefault((await params).store);
  const [count, newDeals] = await Promise.all([
    countDeals(store.id),
    getNewDealsPeriod(store.id),
  ]);
  return (
    <>
      <section className="bg-brand">
        <div className="wrap pt-5 sm:pt-6">
          <h1 className="text-5xl leading-display sm:text-7xl lg:text-8xl">
            {t("title")}
          </h1>
          <p className="mt-3 mb-6 max-w-3xl text-lg sm:mb-8 sm:text-2xl">
            {t("intro", { count, store: store.name })}
          </p>
          <PromoTabs count={count} newCount={newDeals?.count ?? 0} />
        </div>
      </section>
      <KeepFocus className="wrap grid grid-cols-[minmax(0,1fr)_auto] gap-x-2.5 gap-y-4 pt-6 pb-12 [grid-template-areas:'search_aisles'_'results_results'] sm:pt-9 sm:pb-20 lg:grid-cols-[--spacing(65)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:[grid-template-areas:'aisles_search'_'aisles_results']">
        <SearchField
          page="/promos"
          label={t("search.label")}
          placeholder={t("search.placeholder")}
          className="min-w-0 [grid-area:search]"
          groupClassName="h-12 rounded pr-1 pl-3.5 sm:h-13"
          inputClassName="text-lg sm:text-xl md:text-xl"
        />
        <PromosContent>{children}</PromosContent>
      </KeepFocus>
    </>
  );
}
