import { ProductCard } from "@/components/product-card";
import { ProductRow } from "@/components/product-row";
import type { Product } from "@/lib/products";

// A grid on larger screens, a list on phones.
export function ProductList({ products }: { products: Product[] }) {
  if (products.length === 0) return null;
  return (
    <>
      <div className="grid gap-px overflow-hidden rounded border bg-border sm:hidden">
        {products.map((product) => (
          <ProductRow key={product.id} product={product} />
        ))}
      </div>
      <div className="hidden grid-cols-2 gap-5 sm:grid md:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}
