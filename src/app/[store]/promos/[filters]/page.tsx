import type { Metadata } from "next";
import { XIcon } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { ProductCard } from "@/components/product-card";
import { ProductRow } from "@/components/product-row";
import { AisleList } from "@/components/promos/aisle-list";
import { AisleSheet } from "@/components/promos/aisle-sheet";
import { MoreLink } from "@/components/promos/more-link";
import { getNewDealsPeriod } from "@/lib/deals";
import { formatAisleName } from "@/lib/format";
import {
  fromFiltersSegment,
  MAX_PROMOS,
  NO_FILTERS,
  promosHref,
  PROMOS_PER_PAGE,
  toFiltersSegment,
} from "@/lib/promo-filters";
import { getPromos } from "@/lib/promos";
import { getStoreOrDefault } from "@/lib/stores";

export const instant = false;

type Props = PageProps<"/[store]/promos/[filters]">;

export function generateStaticParams() {
  return [NO_FILTERS, { ...NO_FILTERS, onlyNew: true }].map((filters) => ({
    filters: toFiltersSegment(filters),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await getTranslations("promos-page");
  const filters = fromFiltersSegment((await params).filters);
  const { onlyNew, search, aisles, limit } = filters;
  const isFiltered =
    search !== "" || aisles.length > 0 || limit > PROMOS_PER_PAGE;
  return {
    title: t(onlyNew ? "title-new" : "title"),
    description: t("description"),
    alternates: { canonical: promosHref({ ...NO_FILTERS, onlyNew }) },
    robots: isFiltered ? { index: false } : undefined,
  };
}

export default async function PromosPage({ params }: Props) {
  const t = await getTranslations("promos-page");
  const { store, filters: segment } = await params;
  const filters = fromFiltersSegment(segment);
  if (toFiltersSegment(filters) !== segment) notFound();

  const { id: storeId } = await getStoreOrDefault(store);
  const [promos, newDeals] = await Promise.all([
    getPromos(storeId, filters),
    getNewDealsPeriod(storeId),
  ]);
  const { deals } = promos;
  const { onlyNew, search } = filters;
  const aisles = promos.aisles.map((aisle) => ({
    ...aisle,
    name: aisle.name ? formatAisleName(aisle.name) : t("aisles.other"),
  }));
  const selectedAisles = aisles.filter(({ id }) => filters.aisles.includes(id));
  const totalAvailablePromos = (filters.aisles.length > 0 ? selectedAisles : aisles).reduce(
    (sum, { count }) => sum + count,
    0,
  );

  return (
    <>
      <AisleList aisles={aisles} filters={filters} />
      <AisleSheet aisles={aisles} filters={filters} />
      <section className="min-w-0 [grid-area:results]">
        <div className="mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-2 sm:mb-5 lg:min-h-11">
          <p className="mr-1.5 sm:text-xl">
            <span className="text-xl font-extrabold sm:text-2xl">
              {t("results.count", { count: totalAvailablePromos })}
            </span>{" "}
            {search
              ? t("results.for", { search })
              : onlyNew && newDeals
                ? t("results.since", { since: new Date(newDeals.since) })
                : totalAvailablePromos > 0 && selectedAisles.length === 0 && t("results.sorted")}
          </p>

          {/* Show the selected aisles with the option to remove them. */}
          {selectedAisles.length > 0 && (
            <div className="hidden flex-wrap items-center gap-2.5 lg:flex">
              {selectedAisles.map(({ id, name }) => (
                <Link
                  key={id}
                  href={promosHref({
                    ...filters,
                    aisles: filters.aisles.filter((other) => other !== id),
                    limit: PROMOS_PER_PAGE,
                  })}
                  scroll={false}
                  prefetch={false}
                  aria-label={t("aisles.remove", { aisle: name })}
                  className="flex h-10 items-center gap-2 rounded-full bg-primary pr-3 pl-4 font-extrabold text-primary-foreground hover:bg-primary/80"
                >
                  {name}
                  <XIcon className="size-4.5" />
                </Link>
              ))}
              <Link
                href={promosHref({ ...NO_FILTERS, onlyNew })}
                scroll={false}
                prefetch={false}
                className="px-1.5 font-bold text-brand-text underline underline-offset-3"
              >
                {t("aisles.clear-all")}
              </Link>
            </div>
          )}
        </div>

        {/* Show the promos in a grid on larger screens and a list on smaller screens. */}
        {deals.length > 0 && (
          <>
            <div className="grid gap-px overflow-hidden rounded border bg-border sm:hidden">
              {deals.map((deal) => (
                <ProductRow key={deal.id} deal={deal} />
              ))}
            </div>
            <div className="hidden grid-cols-2 gap-5 sm:grid md:grid-cols-3">
              {deals.map((deal) => (
                <ProductCard key={deal.id} deal={deal} />
              ))}
            </div>
          </>
        )}

        {/* Show a "Load more" link if there are more promos available than are currently shown. */}
        {deals.length < totalAvailablePromos && (
          <div className="flex flex-col items-center gap-3 pt-9">
            {filters.limit < MAX_PROMOS && (
              <MoreLink
                href={promosHref({
                  ...filters,
                  limit: filters.limit + PROMOS_PER_PAGE,
                })}
              >
                {t("results.more", {
                  count: Math.min(totalAvailablePromos - deals.length, PROMOS_PER_PAGE),
                })}
              </MoreLink>
            )}
            <p className="text-muted-foreground">
              {t("results.shown", { shown: deals.length, total: totalAvailablePromos })}
            </p>
          </div>
        )}

        {/* Show a message if there are no promos available for the selected filters. */}
        {search && deals.length === totalAvailablePromos && (
          <p className="mt-6 sm:mt-8 sm:text-xl">
            {t(totalAvailablePromos === 0 ? "results.none" : "results.not-found")}{" "}
            <Link
              href={`/zoeken?q=${encodeURIComponent(search)}`}
              prefetch={false}
              className="font-extrabold text-brand-text underline underline-offset-3"
            >
              {t("results.search-all", { search })}
            </Link>
          </p>
        )}
      </section>
    </>
  );
}
