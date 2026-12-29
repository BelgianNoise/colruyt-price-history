import { ProductCard } from "@/components/product-card";
import { ProductRows } from "@/components/product-rows";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

const COLUMNS = {
  2: "",
  3: "md:grid-cols-3",
  4: "md:grid-cols-3 lg:grid-cols-4",
};

// A grid on larger screens, a list on phones.
export function ProductList({
  products,
  maxColumns = 3,
}: {
  products: Product[];
  maxColumns?: 2 | 3 | 4;
}) {
  return (
    <>
      <ProductRows products={products} className="sm:hidden" />
      <div
        className={cn("hidden grid-cols-2 gap-5 sm:grid", COLUMNS[maxColumns])}
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}
