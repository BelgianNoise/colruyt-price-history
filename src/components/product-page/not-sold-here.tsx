import { getTranslations } from "next-intl/server";
import { StorePickerButton } from "@/components/store-picker/store-picker";
import { formatEuro } from "@/lib/format";
import type { LastSale } from "@/lib/product-details";
import { getStorePrices } from "@/lib/store-prices";

export async function NotSoldHere({
  productId,
  storeName,
  lastSale,
}: {
  productId: string;
  storeName: string;
  lastSale: LastSale | null;
}) {
  const t = await getTranslations("product-page.not-sold");
  const stores = await getStorePrices(productId);
  const prices = stores.flatMap(({ price }) => price ?? []);
  const isSoldElsewhere = prices.length > 0;
  return (
    <div className="rounded bg-card p-4.5 sm:p-8">
      <p className="text-3xl leading-none font-black tracking-tight sm:text-5xl">
        {t(lastSale ? "title-no-longer" : "title", { store: storeName })}
      </p>
      <p className="mt-2.5 text-lg leading-snug sm:mt-3.5 sm:text-xl">
        {isSoldElsewhere
          ? t("elsewhere", {
              count: prices.length,
              total: stores.length,
              price: formatEuro(Math.min(...prices)),
            })
          : t("nowhere")}
        {lastSale &&
          ` ${t("last-sale", {
            day: new Date(lastSale.day),
            price: formatEuro(lastSale.price),
          })}`}
      </p>
      {isSoldElsewhere && (
        <StorePickerButton className="text-lg font-extrabold text-brand-text underline underline-offset-3 sm:text-xl">
          {t("choose-other-store")}
        </StorePickerButton>
      )}
    </div>
  );
}
