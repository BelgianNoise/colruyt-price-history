"use client";

import type { ReactNode } from "react";
import { useProductFilters } from "@/components/product-filters/use-product-filters";
import { FavouritePromos } from "@/components/promos/favourite-promos";

export function PromosContent({ children }: { children: ReactNode }) {
  const filters = useProductFilters();
  if (filters.view !== "favourites") return children;
  return <FavouritePromos filters={filters} />;
}
