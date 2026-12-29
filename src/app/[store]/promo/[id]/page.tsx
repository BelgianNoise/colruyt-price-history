import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { PromotionTiers } from "@/components/product-page/promotion-tiers";
import { ProductSection } from "@/components/product-section";
import { getRunningPromotion, type Promotion } from "@/lib/product-promotions";
import { getProductsById } from "@/lib/products";
import { getStoreOrDefault, type Store } from "@/lib/stores";

export const ensureStatic = "navigation";
export const instant = false;

type Props = PageProps<"/[store]/promo/[id]">;

// Next.js wants at least one, but promotions come and go. They are built on their first visit.
export function generateStaticParams() {
  return [{ id: "0" }];
}

async function readPromotion(
  params: Props["params"],
): Promise<{ store: Store; promotion: Promotion }> {
  const { store: storeId, id } = await params;
  if (!/^\d{1,9}$/.test(id)) notFound();
  const store = await getStoreOrDefault(storeId);
  const promotion = await getRunningPromotion(store.id, id);
  if (!promotion) notFound();
  return { store, promotion };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await getTranslations("promo-page");
  const {
    promotion: { tiers, productIds },
  } = await readPromotion(params);
  return {
    title: t("meta-title", {
      percent: Math.max(...tiers.map(({ percentOff }) => percentOff)),
      count: productIds.length,
    }),
    description: t("description"),
    robots: { index: false }, // the page is gone when the promotion ends
  };
}

export default async function PromoPage({ params }: Props) {
  const t = await getTranslations("promo-page");
  const {
    store,
    promotion: { endDay, tiers, productIds },
  } = await readPromotion(params);
  const products = await getProductsById(
    store.id,
    productIds,
    productIds.length,
  );
  return (
    <>
      <section className="bg-brand">
        <div className="wrap pt-5 pb-8 sm:pt-6 sm:pb-10">
          <h1 className="text-5xl leading-display text-balance sm:text-7xl">
            <PromotionTiers tiers={tiers} />
          </h1>
        </div>
      </section>
      <p className="wrap pt-6 text-balance sm:pt-9 sm:text-xl">
        {t("until", { day: new Date(endDay) })}
      </p>
      <ProductSection
        layout="grid-responsive"
        products={products}
        maxColumns={4}
        className="pt-3 sm:pt-5"
      />
    </>
  );
}
