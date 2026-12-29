import { useTranslations } from "next-intl";
import { ProductFactRow } from "@/components/product-page/product-fact-row";
import { SectionHeading } from "@/components/section-heading";
import { formatCountryName } from "@/lib/format";
import type { ProductDetails } from "@/lib/product-details";

export function ProductFacts({ product }: { product: ProductDetails }) {
  const t = useTranslations("product-page.facts");
  const alcohol = Number(product.alcoholVolume);
  return (
    <section className="wrap py-12 sm:py-16">
      <SectionHeading title={t("title")} />
      <dl className="grid gap-x-14 text-lg lg:grid-cols-2">
        <ProductFactRow label={t("brand")} value={product.fullBrandName} />
        <ProductFactRow label={t("aisle")} value={product.aisle.name} />
        <ProductFactRow
          label={t("country")}
          value={formatCountryName(product.countryOfOrigin)}
        />
        <ProductFactRow label={t("content")} value={product.content} />
        {/* Also 0 for products like detergent */}
        {alcohol > 0 && (
          <ProductFactRow
            label={t("alcohol")}
            value={t("alcohol-volume", { volume: alcohol })}
          />
        )}
        {/* No "no": some organic products are not marked as organic */}
        {product.isBio && <ProductFactRow label={t("bio")} value={t("yes")} />}
        <ProductFactRow
          label={t("private-label")}
          value={t(product.isPrivateLabel ? "yes" : "no")}
        />
        <ProductFactRow
          label={t("article-number")}
          value={product.articleNumber}
        />
      </dl>
    </section>
  );
}
