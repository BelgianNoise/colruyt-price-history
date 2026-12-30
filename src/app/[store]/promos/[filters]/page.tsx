import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { PromoResults } from "@/components/promos/promo-results";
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
    view === "favourites" ||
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
  if (filters.view === "favourites") return null; // see PromosContent

  const { id: storeId } = await getStoreOrDefault(store);
  const promos = await getPromos(storeId, filters);
  return <PromoResults filters={filters} promos={promos} />;
}
