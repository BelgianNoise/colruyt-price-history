import { useTranslations } from "next-intl";
import { PastPromotionRow } from "@/components/product-page/past-promotion-row";
import type { PastPromotion } from "@/lib/product-promotions";

const VISIBLE_PROMOTIONS = 5;

export function PastPromotions({
  promotions,
  storeName,
}: {
  promotions: PastPromotion[];
  storeName: string;
}) {
  const t = useTranslations("product-page.past-promotions");
  const tShowMore = useTranslations("show-more");
  if (promotions.length === 0) return null;
  const hidden = promotions.slice(VISIBLE_PROMOTIONS);
  return (
    <section>
      <h2 className="text-4xl sm:text-5xl">{t("title")}</h2>
      <p className="mt-2 text-muted-foreground sm:text-xl">
        {t("period", { store: storeName })}
      </p>
      <ul className="mt-4 max-w-2xl border-t border-foreground">
        {promotions.slice(0, VISIBLE_PROMOTIONS).map((promotion) => (
          <PastPromotionRow key={promotion.id} promotion={promotion} />
        ))}
      </ul>
      {hidden.length > 0 && (
        <details className="group max-w-2xl">
          <summary className="mt-2 flex min-h-11 w-fit cursor-pointer items-center text-lg font-extrabold text-brand-text underline underline-offset-3 group-open:hidden [&::-webkit-details-marker]:hidden">
            {tShowMore("promos", { count: hidden.length })}
          </summary>
          <ul>
            {hidden.map((promotion) => (
              <PastPromotionRow key={promotion.id} promotion={promotion} />
            ))}
          </ul>
        </details>
      )}
    </section>
  );
}
