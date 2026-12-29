import { StorePrices } from "@/components/product-page/store-prices";
import type { ProductDetails } from "@/lib/product-details";
import { getStorePrices } from "@/lib/store-prices";
import type { Store } from "@/lib/stores";

export async function StorePricesLoader({
  store,
  product,
}: {
  store: Store;
  product: ProductDetails;
}) {
  const storePrices = await getStorePrices(product.id);
  return (
    <StorePrices
      storePrices={storePrices}
      ownStoreId={store.id}
      isWeightArticle={product.isWeightArticle}
    />
  );
}
