import "server-only";
import { getNewDealsPeriod } from "@/lib/deals";
import type { ProductFilters } from "@/lib/product-filters";
import { getProducts, type Aisle, type Product } from "@/lib/products";

export type Promos = {
  aisles: Aisle[];
  promos: Product[];
  total: number;
  newSince: string | null; // null: not only the new promos
};

export async function getPromos(
  storeId: string,
  { view, search, aisles, limit }: ProductFilters,
  productIds?: string[],
): Promise<Promos> {
  let newSince: string | null = null;
  if (view === "new") {
    const newDeals = await getNewDealsPeriod(storeId);
    if (!newDeals) return { aisles: [], promos: [], total: 0, newSince };
    newSince = newDeals.since;
  }

  const found = await getProducts(storeId, {
    search,
    aisles,
    limit,
    onlyDeals: true,
    dealsSince: newSince,
    biggestDiscountFirst: true,
    productIds,
  });
  return {
    aisles: found.aisles,
    promos: found.products,
    total: found.dealCount,
    newSince,
  };
}
