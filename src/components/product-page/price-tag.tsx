import { useTranslations } from "next-intl";
import { DealCondition } from "@/components/deal-condition";
import { DiscountBadge } from "@/components/discount-badge";
import { PriceTagRow } from "@/components/product-page/price-tag-row";
import { PromotionLines } from "@/components/product-page/promotion-lines";
import { formatEuro, formatUnitPrice } from "@/lib/format";
import type { ProductPrice } from "@/lib/product-details";
import type { ProductPromotion } from "@/lib/product-promotions";
import { cn } from "@/lib/utils";

export function PriceTag({
  price,
  isWeightArticle,
  promotions,
}: {
  price: ProductPrice;
  isWeightArticle: boolean;
  promotions: ProductPromotion[];
}) {
  const t = useTranslations("product-page.price");
  const { best, minQuantity, single, usual, percentOff, perUnit, unit } = price;
  const isDeal = percentOff !== null;

  let singleLabel = t("without-promo");
  if (isWeightArticle) {
    singleLabel = t("per-kilo");
  } else if (minQuantity !== null && minQuantity > 1) {
    singleLabel = t("per-piece");
  }

  return (
    <div className="relative rounded bg-card px-4.5 pt-9 pb-5 sm:px-8 sm:pt-11 sm:pb-7">
      {isDeal && (
        <DiscountBadge
          percent={percentOff}
          className="absolute -top-3.5 -left-2 text-3xl sm:-left-2.5 sm:text-4xl"
        />
      )}
      <div className="flex flex-wrap items-end justify-between gap-x-7 gap-y-4">
        <p
          className={cn(
            "leading-none whitespace-nowrap",
            isDeal && "text-deal",
          )}
        >
          <span className="text-lg font-extrabold sm:text-2xl">
            <DealCondition
              minQuantity={minQuantity}
              isWeightArticle={isWeightArticle}
              withUnit
            />
          </span>
          <br />
          <span className="text-7xl leading-none font-black tracking-tight lg:text-8xl">
            {formatEuro(best)}
          </span>
        </p>
        <dl className="max-w-sm grow basis-40 space-y-1 empty:hidden sm:max-w-64 sm:text-xl">
          {best < single && (
            <PriceTagRow label={singleLabel} value={formatEuro(single)} />
          )}
          {formatEuro(usual) !== formatEuro(single) && (
            <PriceTagRow
              label={t("average-30-days")}
              value={formatEuro(usual)}
            />
          )}
          {perUnit !== null && (
            <PriceTagRow
              label={t(`per-unit.${unit}`)}
              value={formatUnitPrice(perUnit)}
            />
          )}
        </dl>
      </div>
      <PromotionLines
        quantityPrice={price.quantityPrice}
        isWeightArticle={isWeightArticle}
        promotions={promotions}
      />
    </div>
  );
}
