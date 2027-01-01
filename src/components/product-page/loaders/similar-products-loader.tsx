"use client";

import { useTranslations } from "next-intl";
import { LoadDataWhenOnScreen } from "@/components/load-data-when-on-screen";
import { ProductSection } from "@/components/product-section";
import type { Product } from "@/lib/products";

export function SimilarProductsLoader({
  storeId,
  productId,
}: {
  storeId: string;
  productId: string;
}) {
  const t = useTranslations("similar-products");
  return (
    <LoadDataWhenOnScreen<Product[]>
      url={`/api/similar-products/${storeId}/${productId}`}
    >
      {(products) => (
        <ProductSection
          heading={{ title: t("title") }}
          layout="horizontal-scrolling-cards"
          products={products}
        />
      )}
    </LoadDataWhenOnScreen>
  );
}
