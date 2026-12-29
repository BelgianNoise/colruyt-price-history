import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { PastPromotions } from "@/components/product-page/past-promotions";
import { PriceHistory } from "@/components/product-page/price-history";
import { ProductHeading } from "@/components/product-page/product-heading";
import { StorePrices } from "@/components/product-page/store-prices";
import { formatProductName } from "@/lib/format";
import { getPriceHistory } from "@/lib/price-history";
import { getProductDetails, type ProductDetails } from "@/lib/product-details";
import {
  getPastPromotions,
  getProductPromotions,
} from "@/lib/product-promotions";
import { getStorePrices } from "@/lib/store-prices";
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
  const [promotions, pastPromotions, priceHistory, storePrices] =
    await Promise.all([
      getProductPromotions(store.id, product.id),
      getPastPromotions(store.id, product.id),
      getPriceHistory(store.id, product.id),
      getStorePrices(product.id),
    ]);
  return (
    <>
      <ProductHeading
        product={product}
        promotions={promotions}
        storePrices={storePrices}
        storeName={store.name}
      />
      <PriceHistory points={priceHistory} storeName={store.name} />
      <div className="wrap grid gap-12 py-12 empty:hidden sm:py-16 lg:grid-cols-2 lg:gap-14">
        <StorePrices
          storePrices={storePrices}
          ownStoreId={store.id}
          isWeightArticle={product.isWeightArticle}
        />
        <PastPromotions promotions={pastPromotions} storeName={store.name} />
      </div>
    </>
  );
}
