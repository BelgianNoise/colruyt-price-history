import { getTranslations } from "next-intl/server";
import { ProductSection } from "@/components/product-section";
import { getSimilarProducts } from "@/lib/similar-products";
import type { Store } from "@/lib/stores";

const MAX_PRODUCTS = 8;

export async function SimilarProductsLoader({
  store,
  productId,
}: {
  store: Store;
  productId: string;
}) {
  const t = await getTranslations("product-page.similar-products");
  const products = await getSimilarProducts(store.id, productId, MAX_PRODUCTS);
  return (
    <ProductSection
      heading={{ title: t("title") }}
      layout="horizontal-scrolling-cards"
      products={products}
    />
  );
}
