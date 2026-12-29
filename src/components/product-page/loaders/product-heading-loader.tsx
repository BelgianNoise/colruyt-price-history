import { ProductHeading } from "@/components/product-page/product-heading";
import type { ProductDetails } from "@/lib/product-details";
import { getProductPromotions } from "@/lib/product-promotions";
import { getStorePrices } from "@/lib/store-prices";
import type { Store } from "@/lib/stores";

export async function ProductHeadingLoader({
  store,
  product,
}: {
  store: Store;
  product: ProductDetails;
}) {
  const [promotions, storePrices] = await Promise.all([
    getProductPromotions(store.id, product.id),
    getStorePrices(product.id),
  ]);
  return (
    <ProductHeading
      product={product}
      promotions={promotions}
      storePrices={storePrices}
      storeName={store.name}
    />
  );
}
