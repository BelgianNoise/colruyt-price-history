import { PastPromotions } from "@/components/product-page/past-promotions";
import { getPastPromotions } from "@/lib/product-promotions";
import type { Store } from "@/lib/stores";

export async function PastPromotionsLoader({
  store,
  productId,
}: {
  store: Store;
  productId: string;
}) {
  const promotions = await getPastPromotions(store.id, productId);
  return <PastPromotions promotions={promotions} storeName={store.name} />;
}
