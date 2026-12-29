import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { PastPromotionsLoader } from "@/components/product-page/loaders/past-promotions-loader";
import { PriceHistoryLoader } from "@/components/product-page/loaders/price-history-loader";
import { ProductHeadingLoader } from "@/components/product-page/loaders/product-heading-loader";
import { SamePromotionLoader } from "@/components/product-page/loaders/same-promotion-loader";
import { SimilarProductsLoader } from "@/components/product-page/loaders/similar-products-loader";
import { StorePricesLoader } from "@/components/product-page/loaders/store-prices-loader";
import { PriceHistorySkeleton } from "@/components/product-page/price-history-skeleton";
import { ProductFacts } from "@/components/product-page/product-facts";
import { ProductHeadingSkeleton } from "@/components/product-page/product-heading-skeleton";
import { SectionSkeleton } from "@/components/product-page/section-skeleton";
import { formatProductName } from "@/lib/format";
import { getProductDetails, type ProductDetails } from "@/lib/product-details";
import { getStoreOrDefault, type Store } from "@/lib/stores";

export const instant = false;

type Props = PageProps<"/[store]/product/[id]">;

// Next.js wants at least one. The other products are built on their first visit.
export function generateStaticParams() {
  return [{ id: "158778" }];
}

async function readProduct(
  params: Props["params"],
): Promise<{ store: Store; product: ProductDetails }> {
  const { store: storeId, id } = await params;
  if (!/^\d+$/.test(id)) notFound();
  const store = await getStoreOrDefault(storeId);
  const product = await getProductDetails(store.id, id);
  if (!product) notFound();
  return { store, product };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await getTranslations("product-page");
  const { product } = await readProduct(params);
  const name = [formatProductName(product.brand, product.name), product.content]
    .filter(Boolean)
    .join(" ");
  return {
    title: name,
    description: t("description", { name }),
    alternates: { canonical: `/product/${product.id}` },
  };
}

export default async function ProductPage({ params }: Props) {
  const { store, product } = await readProduct(params);
  return (
    <>
      <Suspense fallback={<ProductHeadingSkeleton />}>
        <ProductHeadingLoader store={store} product={product} />
      </Suspense>
      <Suspense fallback={<PriceHistorySkeleton />}>
        <PriceHistoryLoader store={store} productId={product.id} />
      </Suspense>
      <div className="wrap grid gap-12 py-12 empty:hidden sm:py-16 lg:grid-cols-2 lg:gap-14">
        <Suspense fallback={<SectionSkeleton />}>
          <StorePricesLoader store={store} product={product} />
        </Suspense>
        <Suspense>
          <PastPromotionsLoader store={store} productId={product.id} />
        </Suspense>
      </div>
      <Suspense>
        <SamePromotionLoader store={store} productId={product.id} />
      </Suspense>
      <Suspense>
        <SimilarProductsLoader store={store} productId={product.id} />
      </Suspense>
      <ProductFacts product={product} />
    </>
  );
}
