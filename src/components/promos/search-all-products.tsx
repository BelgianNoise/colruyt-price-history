import Link from "next/link";
import { useTranslations } from "next-intl";
import { filtersHref, NO_FILTERS } from "@/lib/product-filters";

export function SearchAllProducts({
  search,
  hasPromos,
}: {
  search: string;
  hasPromos: boolean;
}) {
  const t = useTranslations("promos-page.results");
  return (
    <p className="mt-6 sm:mt-8 sm:text-xl">
      {t(hasPromos ? "not-found" : "none")}{" "}
      <Link
        href={filtersHref("/zoeken", { ...NO_FILTERS, search })}
        prefetch={false}
        className="font-extrabold text-brand-text underline underline-offset-3"
      >
        {t("search-all", { search })}
      </Link>
    </p>
  );
}
