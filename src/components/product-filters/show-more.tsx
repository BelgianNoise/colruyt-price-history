import { useTranslations } from "next-intl";
import { MoreLink } from "@/components/product-filters/more-link";
import {
  filtersHref,
  MAX_PRODUCTS,
  PRODUCTS_PER_PAGE,
  type FilteredPage,
  type ProductFilters,
} from "@/lib/product-filters";

export function ShowMore({
  page,
  filters,
  shown,
  total,
}: {
  page: FilteredPage;
  filters: ProductFilters;
  shown: number;
  total: number;
}) {
  const t = useTranslations("show-more");
  if (shown >= total) return null;
  return (
    <div className="flex flex-col items-center gap-3 pt-9">
      {filters.limit < MAX_PRODUCTS && (
        <MoreLink
          href={filtersHref(page, {
            ...filters,
            limit: filters.limit + PRODUCTS_PER_PAGE,
          })}
        >
          {t(page === "/promos" ? "promos" : "products", {
            count: Math.min(total - shown, PRODUCTS_PER_PAGE),
          })}
        </MoreLink>
      )}
      <p className="text-muted-foreground">{t("shown", { shown, total })}</p>
    </div>
  );
}
