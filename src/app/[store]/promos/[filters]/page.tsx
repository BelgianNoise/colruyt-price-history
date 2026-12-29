import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { AisleList } from "@/components/product-filters/aisle-list";
import { AisleSheet } from "@/components/product-filters/aisle-sheet";
import { SelectedAisles } from "@/components/product-filters/selected-aisles";
import { ShowMore } from "@/components/product-filters/show-more";
import { ProductSection } from "@/components/product-section";
import { PromosSummary } from "@/components/promos/promos-summary";
import { SearchAllProducts } from "@/components/promos/search-all-products";
import {
  filtersHref,
  fromFiltersSegment,
  NO_FILTERS,
  PRODUCTS_PER_PAGE,
  toFiltersSegment,
  type ProductFilters,
} from "@/lib/product-filters";
import { getPromos } from "@/lib/promos";
import { getStoreOrDefault } from "@/lib/stores";

export const ensureStatic = "navigation";
export const instant = false;

type Props = PageProps<"/[store]/promos/[filters]">;

const ONLY_NEW: ProductFilters = { ...NO_FILTERS, view: "new" };

// The two tabs without other filters are built in advance.
export function generateStaticParams() {
  return [NO_FILTERS, ONLY_NEW].map((filters) => ({
    filters: toFiltersSegment(filters),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await getTranslations("promos-page");
  const { view, search, aisles, limit } = fromFiltersSegment(
    (await params).filters,
  );
  const onlyNew = view === "new";
  const isFiltered =
    search !== "" || aisles.length > 0 || limit > PRODUCTS_PER_PAGE;
  return {
    title: t(onlyNew ? "title-new" : "title"),
    description: t("description"),
    alternates: {
      canonical: filtersHref("/promos", onlyNew ? ONLY_NEW : NO_FILTERS),
    },
    robots: isFiltered ? { index: false } : undefined,
  };
}

export default async function PromosPage({ params }: Props) {
  const { store, filters: segment } = await params;
  const filters = fromFiltersSegment(segment);
  if (toFiltersSegment(filters) !== segment) notFound();

  const { id: storeId } = await getStoreOrDefault(store);
  const { aisles, promos, total, newSince } = await getPromos(storeId, filters);
  const isEverythingShown = promos.length === total;

  return (
    <>
      <AisleList page="/promos" aisles={aisles} filters={filters} />
      <AisleSheet page="/promos" aisles={aisles} filters={filters} />
      <section className="min-w-0 [grid-area:results]">
        <div className="mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-2 sm:mb-5 lg:min-h-11">
          <PromosSummary filters={filters} total={total} newSince={newSince} />
          <SelectedAisles page="/promos" aisles={aisles} filters={filters} />
        </div>
        <ProductSection
          layout="grid-responsive"
          products={promos}
          className="p-0 sm:p-0"
        />
        <ShowMore
          page="/promos"
          filters={filters}
          shown={promos.length}
          total={total}
        />
        {filters.search && isEverythingShown && (
          <SearchAllProducts search={filters.search} hasPromos={total > 0} />
        )}
      </section>
    </>
  );
}
