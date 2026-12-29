import Link from "next/link";
import { useTranslations } from "next-intl";
import { DealCondition } from "@/components/deal-condition";
import { PromotionTiers } from "@/components/product-page/promotion-tiers";
import { formatEuro } from "@/lib/format";
import type { ProductPrice } from "@/lib/product-details";
import type { ProductPromotion } from "@/lib/product-promotions";

export function PromotionLines({
  quantityPrice,
  isWeightArticle,
  promotions,
}: {
  quantityPrice: ProductPrice["quantityPrice"];
  isWeightArticle: boolean;
  promotions: ProductPromotion[];
}) {
  const t = useTranslations("product-page.promotions");

  return (
    <div className="mt-4.5 divide-y border-t border-foreground leading-snug *:py-3.5 *:last:pb-0 empty:hidden sm:text-lg">
      {quantityPrice && (
        <p>
          <span className="font-extrabold">
            {formatEuro(quantityPrice.price)}{" "}
            <DealCondition
              minQuantity={quantityPrice.minQuantity}
              isWeightArticle={isWeightArticle}
              withUnit
            />
            ,
          </span>{" "}
          {t("quantity-price")}
          {promotions.length > 0 && ` ${t("on-top")}`}
        </p>
      )}
      {promotions.map((promotion) => (
        <p key={promotion.id}>
          <span className="font-extrabold">
            <PromotionTiers tiers={promotion.tiers} />,
          </span>{" "}
          {t("until", { day: new Date(promotion.endDay) })}{" "}
          {t.rich("product-count", {
            count: promotion.otherProductIds.length + 1,
            link: (text) => (
              <Link
                href={`/promo/${promotion.id}`}
                className="font-extrabold text-brand-text underline underline-offset-3"
              >
                {text}
              </Link>
            ),
          })}
        </p>
      ))}
    </div>
  );
}
