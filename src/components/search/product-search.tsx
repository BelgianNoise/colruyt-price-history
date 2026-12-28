"use client";

import { useTranslations } from "next-intl";
import { SearchField } from "@/components/product-filters/search-field";
import { useProductFilters } from "@/components/product-filters/use-product-filters";

export function ProductSearch({
  aisles,
}: {
  aisles: { id: string; name: string }[];
}) {
  const t = useTranslations("search-page.search");
  const { aisles: selected } = useProductFilters();
  const aisle =
    selected.length === 1 && aisles.find(({ id }) => id === selected[0]);
  return (
    <SearchField
      page="/zoeken"
      label={t("label")}
      placeholder={
        aisle
          ? t("placeholder-aisle", { aisle: aisle.name.toLowerCase() })
          : t("placeholder")
      }
      groupClassName="h-14.5 max-w-190 rounded-full border-0 bg-background pr-2 pl-4.5 sm:h-17 sm:pl-6 [&_svg]:size-6"
      inputClassName="text-xl sm:text-2xl md:text-2xl"
    />
  );
}
