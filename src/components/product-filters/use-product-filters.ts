import { useSelectedLayoutSegment } from "next/navigation";
import { fromFiltersSegment, type ProductFilters } from "@/lib/product-filters";

// For components in the layout of /promos and /zoeken. Unlike useSearchParams, this is
// already known when the page is prerendered.
export function useProductFilters(): ProductFilters {
  return fromFiltersSegment(useSelectedLayoutSegment() ?? "");
}
