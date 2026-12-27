import { useTranslations } from "next-intl";

export function DealCondition({
  minQuantity,
  isWeightArticle,
}: {
  minQuantity: number | null;
  isWeightArticle: boolean;
}) {
  const t = useTranslations("deal");
  if (minQuantity === null) return t(isWeightArticle ? "per-kilo" : "per-piece");
  return t(isWeightArticle ? "from-kilos" : "from-pieces", {
    quantity: minQuantity,
  });
}
