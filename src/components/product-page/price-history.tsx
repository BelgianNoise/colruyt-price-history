import { useTranslations } from "next-intl";
import { PriceChart } from "@/components/price-chart/price-chart";
import type { PricePoint } from "@/lib/price-chart";

export function PriceHistory({
  points,
  storeName,
}: {
  points: PricePoint[];
  storeName: string;
}) {
  const t = useTranslations("product-page.price-history");
  if (points.length === 0) return null;
  return (
    <section className="bg-brand-soft">
      <div className="wrap py-12 sm:py-16">
        <PriceChart title={t("title")} storeName={storeName} points={points} />
      </div>
    </section>
  );
}
