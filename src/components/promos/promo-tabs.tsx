"use client";

import { useTranslations } from "next-intl";
import { FilterTabs } from "@/components/product-filters/filter-tabs";
import { useProductFilters } from "@/components/product-filters/use-product-filters";
import { useFavouritePromos } from "@/components/promos/use-favourite-promos";
import {
  filtersHref,
  NO_FILTERS,
  PRODUCTS_PER_PAGE,
} from "@/lib/product-filters";

export function PromoTabs({
  count,
  newCount,
}: {
  count: number;
  newCount: number;
}) {
  const t = useTranslations("promos-page.tabs");
  const filters = { ...useProductFilters(), limit: PRODUCTS_PER_PAGE };
  const favourites = useFavouritePromos(NO_FILTERS);
  const tabs = [
    {
      label: t("all"),
      count,
      href: filtersHref("/promos", { ...filters, view: null }),
      isCurrent: filters.view === null,
    },
    {
      label: t("new"),
      count: newCount,
      href: filtersHref("/promos", { ...filters, view: "new" }),
      isCurrent: filters.view === "new",
    },
  ];
  if (favourites) {
    tabs.push({
      label: t("favourites"),
      count: favourites.total,
      href: filtersHref("/promos", { ...filters, view: "favourites" }),
      isCurrent: filters.view === "favourites",
    });
  }
  return <FilterTabs label={t("label")} tabs={tabs} />;
}
