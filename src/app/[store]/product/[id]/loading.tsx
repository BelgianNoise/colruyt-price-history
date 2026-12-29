import { PriceHistorySkeleton } from "@/components/product-page/price-history-skeleton";
import { ProductHeadingSkeleton } from "@/components/product-page/product-heading-skeleton";

// Also keeps the footer out of view, so it doesn't jump when the product appears.
export default function ProductLoading() {
  return (
    <>
      <ProductHeadingSkeleton />
      <PriceHistorySkeleton />
    </>
  );
}
