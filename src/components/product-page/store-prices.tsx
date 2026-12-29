import { useTranslations } from "next-intl";
import { StorePriceRow } from "@/components/product-page/store-price-row";
import type { StorePrice } from "@/lib/store-prices";

export function StorePrices({
  storePrices,
  ownStoreId,
  isWeightArticle,
}: {
  storePrices: StorePrice[];
  ownStoreId: string;
  isWeightArticle: boolean;
}) {
  const t = useTranslations("product-page.store-prices");
  const storesByPrice = Map.groupBy(storePrices, ({ price }) => price);
  const notSold = storesByPrice.get(null);
  const prices = [...storesByPrice.keys()]
    .filter((price) => price !== null)
    .sort((a, b) => a - b);
  if (prices.length === 0) return null;
  return (
    <section className="wrap py-12 sm:py-16">
      <h2 className="text-4xl sm:text-5xl">{t("title")}</h2>
      <p className="mt-2 text-muted-foreground sm:text-xl">
        {t(isWeightArticle ? "per-kilo" : "per-piece")}
      </p>
      <ul className="mt-4 max-w-2xl border-t border-foreground">
        {prices.map((price) => (
          <StorePriceRow
            key={price}
            price={price}
            stores={storesByPrice.get(price) ?? []}
            ownStoreId={ownStoreId}
          />
        ))}
        {notSold && (
          <StorePriceRow
            price={null}
            stores={notSold}
            ownStoreId={ownStoreId}
          />
        )}
      </ul>
    </section>
  );
}
