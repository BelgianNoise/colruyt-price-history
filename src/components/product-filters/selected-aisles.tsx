import { XIcon } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  filtersHref,
  PRODUCTS_PER_PAGE,
  type FilteredPage,
  type ProductFilters,
} from "@/lib/product-filters";
import type { Aisle } from "@/lib/products";

// The selected aisles with the option to remove them. Phones have the sheet.
export function SelectedAisles({
  page,
  aisles,
  filters,
}: {
  page: FilteredPage;
  aisles: Aisle[];
  filters: ProductFilters;
}) {
  const t = useTranslations("aisles");
  const selected = aisles.filter(({ id }) => filters.aisles.includes(id));
  if (selected.length === 0) return null;
  return (
    <div className="hidden flex-wrap items-center gap-2.5 lg:flex">
      {selected.map(({ id, name }) => (
        <Link
          key={id}
          href={filtersHref(page, {
            ...filters,
            aisles: filters.aisles.filter((other) => other !== id),
            limit: PRODUCTS_PER_PAGE,
          })}
          scroll={false}
          prefetch={false}
          aria-label={t("remove", { aisle: name })}
          className="flex h-10 items-center gap-2 rounded-full bg-primary pr-3 pl-4 font-extrabold text-primary-foreground hover:bg-primary/80"
        >
          {name}
          <XIcon className="size-4.5" />
        </Link>
      ))}
      <Link
        href={filtersHref(page, {
          ...filters,
          search: "",
          aisles: [],
          limit: PRODUCTS_PER_PAGE,
        })}
        scroll={false}
        prefetch={false}
        className="px-1.5 font-bold text-brand-text underline underline-offset-3"
      >
        {t("clear-all")}
      </Link>
    </div>
  );
}
