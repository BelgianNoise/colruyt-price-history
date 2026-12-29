import type { ComponentProps } from "react";
import { ProductList } from "@/components/product-list";
import { ProductRows } from "@/components/product-rows";
import { ProductScroller } from "@/components/product-scroller";
import { SectionHeading } from "@/components/section-heading";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

export function ProductSection({
  heading,
  layout,
  products,
  className,
  maxColumns,
}: {
  heading?: ComponentProps<typeof SectionHeading>;
  layout: "horizontal-scrolling-cards" | "grid-rows" | "grid-responsive";
  products: Product[];
  className?: string;
  maxColumns?: 2 | 3 | 4; // only for grid-responsive
}) {
  if (products.length === 0) return null;
  return (
    <section className={cn("wrap py-12 sm:py-16", className)}>
      {heading && <SectionHeading {...heading} />}
      {layout === "horizontal-scrolling-cards" && (
        <ProductScroller products={products} />
      )}
      {layout === "grid-rows" && (
        <ProductRows products={products} className="lg:grid-cols-2" />
      )}
      {layout === "grid-responsive" && (
        <ProductList products={products} maxColumns={maxColumns} />
      )}
    </section>
  );
}
