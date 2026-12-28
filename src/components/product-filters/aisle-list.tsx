"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { startTransition, useOptimistic } from "react";
import { AisleCheckboxes } from "@/components/product-filters/aisle-checkboxes";
import {
  filtersHref,
  PRODUCTS_PER_PAGE,
  type FilteredPage,
  type ProductFilters,
} from "@/lib/product-filters";
import type { Aisle } from "@/lib/products";

export function AisleList({
  page,
  aisles,
  filters,
}: {
  page: FilteredPage;
  aisles: Aisle[];
  filters: ProductFilters;
}) {
  const t = useTranslations("aisles");
  const router = useRouter();
  const [selected, setSelected] = useOptimistic(filters.aisles);

  function select(aisles: string[]) {
    startTransition(() => {
      setSelected(aisles);
      router.push(filtersHref(page, { ...filters, aisles, limit: PRODUCTS_PER_PAGE }), {
        scroll: false,
      });
    });
  }

  return (
    <aside className="hidden [grid-area:aisles] lg:block">
      <h2 className="flex min-h-13 items-center text-2xl">{t("title")}</h2>
      <AisleCheckboxes
        aisles={aisles}
        selected={selected}
        onChange={select}
        className="mt-2"
      />
    </aside>
  );
}
