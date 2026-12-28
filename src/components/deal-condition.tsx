import { useTranslations } from "next-intl";

export function DealCondition({
  minQuantity,
  isWeightArticle,
  withUnit = false,
}: {
  minQuantity: number | null;
  isWeightArticle: boolean;
  withUnit?: boolean; // "vanaf 2 stuks" instead of "vanaf 2"
}) {
  const t = useTranslations("deal");
  if (isWeightArticle) {
    return minQuantity === null
      ? t("per-kilo")
      : t("from-kilos", { quantity: minQuantity });
  }
  if (minQuantity === null || minQuantity <= 1) return t("per-piece");
  return t(withUnit ? "from-pieces-with-unit" : "from-pieces", {
    quantity: minQuantity,
  });
}
