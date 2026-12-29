import { ProductRow } from "@/components/product-row";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

export function ProductRows({
  products,
  className,
}: {
  products: Product[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid gap-px overflow-hidden rounded border bg-border",
        className,
      )}
    >
      {products.map((product) => (
        <ProductRow key={product.id} product={product} />
      ))}
    </div>
  );
}
