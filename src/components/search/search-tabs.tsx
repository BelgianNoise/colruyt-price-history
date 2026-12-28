import { useTranslations } from "next-intl";
import { FilterTabs } from "@/components/product-filters/filter-tabs";
import {
  filtersHref,
  PRODUCTS_PER_PAGE,
  type ProductFilters,
} from "@/lib/product-filters";

export function SearchTabs({
  filters,
  productCount,
  dealCount,
}: {
  filters: ProductFilters;
  productCount: number;
  dealCount: number;
}) {
  const t = useTranslations("search-page.tabs");
  const firstPage = { ...filters, limit: PRODUCTS_PER_PAGE };
  return (
    <FilterTabs
      label={t("label")}
      tabs={[
        {
          label: t("all"),
          count: productCount,
          href: filtersHref("/zoeken", { ...firstPage, view: null }),
          isCurrent: filters.view !== "promos",
        },
        {
          label: t("promos"),
          count: dealCount,
          href: filtersHref("/zoeken", { ...firstPage, view: "promos" }),
          isCurrent: filters.view === "promos",
        },
      ]}
    />
  );
}
