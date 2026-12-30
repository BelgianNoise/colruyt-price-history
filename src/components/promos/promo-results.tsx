import { AisleList } from "@/components/product-filters/aisle-list";
import { AisleSheet } from "@/components/product-filters/aisle-sheet";
import { SelectedAisles } from "@/components/product-filters/selected-aisles";
import { ShowMore } from "@/components/product-filters/show-more";
import { ProductSection } from "@/components/product-section";
import { PromosSummary } from "@/components/promos/promos-summary";
import { SearchAllProducts } from "@/components/promos/search-all-products";
import type { ProductFilters } from "@/lib/product-filters";
import type { Promos } from "@/lib/promos";

export function PromoResults({
  filters,
  promos: { aisles, promos, total, newSince },
}: {
  filters: ProductFilters;
  promos: Promos;
}) {
  const isEverythingShown = promos.length === total;
  return (
    <>
      <AisleList page="/promos" aisles={aisles} filters={filters} />
      <AisleSheet page="/promos" aisles={aisles} filters={filters} />
      <section className="min-w-0 [grid-area:results]">
        <div className="mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-2 sm:mb-5 lg:min-h-11">
          <PromosSummary filters={filters} total={total} newSince={newSince} />
          <SelectedAisles page="/promos" aisles={aisles} filters={filters} />
        </div>
        <ProductSection
          layout="grid-responsive"
          products={promos}
          className="p-0 sm:p-0"
        />
        <ShowMore
          page="/promos"
          filters={filters}
          shown={promos.length}
          total={total}
        />
        {filters.search && isEverythingShown && (
          <SearchAllProducts search={filters.search} hasPromos={total > 0} />
        )}
      </section>
    </>
  );
}
