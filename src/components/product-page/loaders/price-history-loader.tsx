import { PriceHistory } from "@/components/product-page/price-history";
import { getPriceHistory } from "@/lib/price-history";
import type { Store } from "@/lib/stores";

export async function PriceHistoryLoader({
  store,
  productId,
}: {
  store: Store;
  productId: string;
}) {
  const points = await getPriceHistory(store.id, productId);
  return <PriceHistory points={points} storeName={store.name} />;
}
