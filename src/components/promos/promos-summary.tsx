import { useTranslations } from "next-intl";
import type { ProductFilters } from "@/lib/product-filters";

// "15 promo's voor “cola”"
export function PromosSummary({
  filters,
  total,
  newSince,
}: {
  filters: ProductFilters;
  total: number;
  newSince: string | null;
}) {
  const t = useTranslations("promos-page.results");

  function describe() {
    if (filters.search) return t("for", { search: filters.search });
    if (newSince) return t("since", { since: new Date(newSince) });
    if (filters.view === "favourites" && total === 0) return t("no-favourites");
    if (total > 0 && filters.aisles.length === 0) return t("sorted");
  }

  return (
    <p className="mr-1.5 sm:text-xl">
      <span className="text-xl font-extrabold sm:text-2xl">
        {t("count", { count: total })}
      </span>{" "}
      {describe()}
    </p>
  );
}
