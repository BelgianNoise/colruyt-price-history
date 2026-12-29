import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { AisleList } from "@/components/product-filters/aisle-list";
import { AisleSheet } from "@/components/product-filters/aisle-sheet";
import { SelectedAisles } from "@/components/product-filters/selected-aisles";
import { ShowMore } from "@/components/product-filters/show-more";
import { ProductSection } from "@/components/product-section";
import { AisleGrid } from "@/components/search/aisle-grid";
import { SearchTabs } from "@/components/search/search-tabs";
import { getAisles } from "@/lib/aisles";
import {
  filtersHref,
  fromFiltersSegment,
  NO_FILTERS,
  PRODUCTS_PER_PAGE,
  toFiltersSegment,
} from "@/lib/product-filters";
import { getProducts } from "@/lib/products";
import { getStoreOrDefault } from "@/lib/stores";

export const ensureStatic = "navigation";
export const instant = false;

type Props = PageProps<"/[store]/zoeken/[filters]">;

export function generateStaticParams() {
  return [{ filters: toFiltersSegment(NO_FILTERS) }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await getTranslations("search-page");
  const isFiltered = (await params).filters !== toFiltersSegment(NO_FILTERS);
  return {
    title: t("meta-title"),
    description: t("description"),
    alternates: { canonical: "/zoeken" },
    robots: isFiltered ? { index: false } : undefined,
  };
}

export default async function SearchPage({ params }: Props) {
  const t = await getTranslations("search-page");
  const { store, filters: segment } = await params;
  const filters = fromFiltersSegment(segment);
  if (toFiltersSegment(filters) !== segment) notFound();

  const { id: storeId, name: storeName } = await getStoreOrDefault(store);
  const { search } = filters;
  const onlyDeals = filters.view === "promos";

  // Nothing to search for yet: show the aisles.
  if (!search && filters.aisles.length === 0) {
    return (
      <>
        <div className="h-8 bg-brand sm:h-12" />
        <div className="wrap pt-8 pb-12 sm:pt-12 sm:pb-18">
          <AisleGrid aisles={await getAisles(storeId)} />
        </div>
      </>
    );
  }

  const { aisles, products, productCount, dealCount } = await getProducts(
    storeId,
    {
      search,
      aisles: filters.aisles,
      limit: filters.limit,
      onlyDeals,
    },
  );

  if (productCount === 0 && filters.aisles.length === 0) {
    return (
      <>
        <div className="h-8 bg-brand sm:h-12" />
        <div className="wrap pt-8 pb-12 sm:pt-12 sm:pb-18">
          <h2 className="text-4xl sm:text-5xl">
            {t("nothing-found.title", { search, store: storeName })}
          </h2>
          <p className="mt-3 mb-9 max-w-2xl text-xl sm:mb-12 sm:text-2xl">
            {t("nothing-found.text")}
          </p>
          <AisleGrid aisles={await getAisles(storeId)} />
        </div>
      </>
    );
  }

  const total = onlyDeals ? dealCount : productCount;

  return (
    <>
      <div className="bg-brand">
        <div className="wrap pt-5 sm:pt-7">
          <SearchTabs
            filters={filters}
            productCount={productCount}
            dealCount={dealCount}
          />
        </div>
      </div>
      <div className="wrap grid grid-cols-[minmax(0,1fr)] pt-5 pb-12 [grid-template-areas:'results'] sm:pt-8 sm:pb-20 lg:grid-cols-[--spacing(65)_minmax(0,1fr)] lg:gap-x-12 lg:[grid-template-areas:'aisles_results']">
        <AisleList page="/zoeken" aisles={aisles} filters={filters} />
        <section className="min-w-0 [grid-area:results]">
          <div className="mb-4 flex items-center gap-x-4 gap-y-2 sm:mb-5 lg:min-h-13 lg:flex-wrap">
            <p className="mr-auto min-w-0 sm:text-xl lg:mr-0">
              <span className="text-xl font-extrabold sm:text-2xl">
                {t(onlyDeals ? "results.count-promos" : "results.count", {
                  count: total,
                })}
              </span>{" "}
              {search && t("results.for", { search })}
            </p>
            <AisleSheet page="/zoeken" aisles={aisles} filters={filters} />
            <SelectedAisles page="/zoeken" aisles={aisles} filters={filters} />
          </div>
          <ProductSection
            layout="grid-responsive"
            products={products}
            className="p-0 sm:p-0"
          />
          <ShowMore
            page="/zoeken"
            filters={filters}
            shown={products.length}
            total={total}
          />
          {search && productCount === 0 && (
            <p className="sm:text-xl">
              {t("results.none-in-aisles")}{" "}
              <Link
                href={filtersHref("/zoeken", {
                  ...filters,
                  aisles: [],
                  limit: PRODUCTS_PER_PAGE,
                })}
                scroll={false}
                prefetch={false}
                className="font-extrabold text-brand-text underline underline-offset-3"
              >
                {t("results.search-all-aisles", { search })}
              </Link>
            </p>
          )}
        </section>
      </div>
    </>
  );
}
