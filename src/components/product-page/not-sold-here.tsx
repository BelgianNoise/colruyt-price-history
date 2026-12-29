import { useTranslations } from "next-intl";
import { StorePickerButton } from "@/components/store-picker/store-picker";
import { formatEuro } from "@/lib/format";
import type { LastSale } from "@/lib/product-details";
import type { StorePrice } from "@/lib/store-prices";

export function NotSoldHere({
  storePrices,
  storeName,
  lastSale,
}: {
  storePrices: StorePrice[];
  storeName: string;
  lastSale: LastSale | null;
}) {
  const t = useTranslations("product-page.not-sold");
  const prices = storePrices.flatMap(({ price }) => price ?? []);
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
              total: storePrices.length,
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
