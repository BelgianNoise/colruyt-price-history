"use client";

import { useTranslations } from "next-intl";
import { FilterTabs } from "@/components/product-filters/filter-tabs";
import { useProductFilters } from "@/components/product-filters/use-product-filters";
import { filtersHref, PRODUCTS_PER_PAGE } from "@/lib/product-filters";

export function PromoTabs({
  count,
  newCount,
}: {
  count: number;
  newCount: number;
}) {
  const t = useTranslations("promos-page.tabs");
  const filters = { ...useProductFilters(), limit: PRODUCTS_PER_PAGE };
  return (
    <FilterTabs
      label={t("label")}
      tabs={[
        {
          label: t("all"),
          count,
          href: filtersHref("/promos", { ...filters, view: null }),
          isCurrent: filters.view !== "new",
        },
        {
          label: t("new"),
          count: newCount,
          href: filtersHref("/promos", { ...filters, view: "new" }),
          isCurrent: filters.view === "new",
        },
      ]}
    />
  );
}
