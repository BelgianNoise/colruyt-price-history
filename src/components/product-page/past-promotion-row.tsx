import { useFormatter, useTranslations } from "next-intl";
import { PromotionTiers } from "@/components/product-page/promotion-tiers";
import type { PastPromotion } from "@/lib/product-promotions";
import { cn } from "@/lib/utils";

export function PastPromotionRow({
  promotion: { startDay, endDay, tiers },
}: {
  promotion: PastPromotion;
}) {
  const t = useTranslations("product-page.past-promotions");
  const format = useFormatter();
  return (
    <li className="flex items-baseline justify-between gap-3.5 border-b py-3">
      <span className="shrink-0">
        {format.dateTimeRange(new Date(startDay), new Date(endDay), {
          day: "numeric",
          month: "short",
          year: "numeric",
        })}
      </span>
      {tiers ? (
        <span
          className={cn(
            "text-right font-extrabold text-balance",
            tiers.some(({ percentOff }) => percentOff >= 50) && "text-deal",
          )}
        >
          <PromotionTiers tiers={tiers} />
        </span>
      ) : (
        <span className="text-right text-muted-foreground">
          {t("unknown-discount")}
        </span>
      )}
    </li>
  );
}
