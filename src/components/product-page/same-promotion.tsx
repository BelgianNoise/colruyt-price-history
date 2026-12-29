import { useTranslations } from "next-intl";
import { PromotionTiers } from "@/components/product-page/promotion-tiers";
import { ProductSection } from "@/components/product-section";
import type { ProductPromotion } from "@/lib/product-promotions";
import type { Product } from "@/lib/products";

export function SamePromotion({
  promotion: { id, tiers, endDay, otherProductIds },
  products,
}: {
  promotion: ProductPromotion;
  products: Product[];
}) {
  const t = useTranslations("product-page");
  return (
    <div className="bg-brand-soft">
      <ProductSection
        heading={{
          title: t("same-promotion.title"),
          subtitle: (
            <>
              <PromotionTiers tiers={tiers} />,{" "}
              {t("promotions.until", { day: new Date(endDay) })}
            </>
          ),
          linkLabel: t("same-promotion.link", {
            count: otherProductIds.length + 1,
          }),
          href: `/promo/${id}`,
        }}
        layout="horizontal-scrolling-cards"
        products={products}
      />
    </div>
  );
}
