import { SamePromotion } from "@/components/product-page/same-promotion";
import { getProductPromotions } from "@/lib/product-promotions";
import { getProductsById } from "@/lib/products";
import type { Store } from "@/lib/stores";

const PRODUCTS_PER_PROMOTION = 12;

export async function SamePromotionLoader({
  store,
  productId,
}: {
  store: Store;
  productId: string;
}) {
  const promotions = await getProductPromotions(store.id, productId);
  const productsPerPromotion = await Promise.all(
    promotions.map(({ otherProductIds }) =>
      getProductsById(store.id, otherProductIds, PRODUCTS_PER_PROMOTION),
    ),
  );
  return promotions.map((promotion, index) => (
    <SamePromotion
      key={promotion.id}
      promotion={promotion}
      products={productsPerPromotion[index]}
    />
  ));
}
