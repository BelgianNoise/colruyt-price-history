import { useTranslations } from "next-intl";
import { Fragment } from "react";
import { DealCondition } from "@/components/deal-condition";
import type { PromotionTier } from "@/lib/product-promotions";

export function PromotionTiers({ tiers }: { tiers: PromotionTier[] }) {
  const t = useTranslations("product-page.promotions");
  return tiers.map(({ percentOff, minQuantity, unit }, index) => (
    <Fragment key={minQuantity}>
      {t(index === 0 ? "discount" : "or-discount", { percent: percentOff })}
      {(unit === "K" || minQuantity > 1) && (
        <>
          {" "}
          <DealCondition
            minQuantity={minQuantity}
            isWeightArticle={unit === "K"}
            withUnit
          />
        </>
      )}
    </Fragment>
  ));
}
