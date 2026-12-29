import { useTranslations } from "next-intl";
import { formatEuro } from "@/lib/format";
import type { StorePrice } from "@/lib/store-prices";

export function StorePriceRow({
  price,
  stores,
  ownStoreId,
}: {
  price: number | null; // null: not sold
  stores: StorePrice[];
  ownStoreId: string;
}) {
  const t = useTranslations("product-page.store-prices");
  const ownStore = stores.find(({ storeId }) => storeId === ownStoreId);
  const otherStores = stores.filter((store) => store !== ownStore);
  return (
    <li className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-baseline gap-3.5 border-b py-3.5">
      {price === null ? (
        <span className="text-muted-foreground">{t("not-sold")}</span>
      ) : (
        <span className="text-2xl leading-none font-black tracking-tight sm:text-3xl">
          {formatEuro(price)}
        </span>
      )}
      <div>
        {ownStore && (
          <p className="font-extrabold">
            {t("own-store", { store: ownStore.storeName })}
          </p>
        )}
        {otherStores.length > 0 && (
          <p>{otherStores.map(({ storeName }) => storeName).join(", ")}</p>
        )}
      </div>
    </li>
  );
}
