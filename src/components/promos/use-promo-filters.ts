import { useSelectedLayoutSegment } from "next/navigation";
import { fromFiltersSegment, type PromoFilters } from "@/lib/promo-filters";

// For components in the layout of /promos. Unlike useSearchParams, this is
// already known when the page is prerendered.
export function usePromoFilters(): PromoFilters {
  return fromFiltersSegment(useSelectedLayoutSegment() ?? "");
}
