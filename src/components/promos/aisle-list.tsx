"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { startTransition, useOptimistic } from "react";
import { AisleCheckboxes } from "@/components/promos/aisle-checkboxes";
import {
  promosHref,
  PROMOS_PER_PAGE,
  type PromoFilters,
} from "@/lib/promo-filters";
import type { Aisle } from "@/lib/promos";

export function AisleList({
  aisles,
  filters,
}: {
  aisles: Aisle[];
  filters: PromoFilters;
}) {
  const t = useTranslations("promos-page.aisles");
  const router = useRouter();
  const [selected, setSelected] = useOptimistic(filters.aisles);

  function select(aisles: string[]) {
    startTransition(() => {
      setSelected(aisles);
      router.push(promosHref({ ...filters, aisles, limit: PROMOS_PER_PAGE }), {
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
