import { useEffect, useState } from "react";
import { useUserData } from "@/components/account/user-data-provider";
import { toFiltersSegment, type ProductFilters } from "@/lib/product-filters";
import type { Promos } from "@/lib/promos";

// null: not logged in, or not loaded yet.
export function useFavouritePromos(filters: ProductFilters): Promos | null {
  const { preferredStore, favouriteProductIds } = useUserData();
  const [promos, setPromos] = useState<Promos | null>(null);
  const storeId = preferredStore?.id;
  const segment = toFiltersSegment(filters);

  useEffect(() => {
    if (!storeId) return;
    const controller = new AbortController();
    async function load() {
      const response = await fetch(`/api/promos/${storeId}/${segment}`, {
        method: "POST",
        body: JSON.stringify({ productIds: favouriteProductIds }),
        signal: controller.signal,
      });
      if (response.ok) setPromos(await response.json());
    }
    load().catch(() => {});
    return () => controller.abort();
  }, [storeId, favouriteProductIds, segment]);

  return storeId ? promos : null;
}
