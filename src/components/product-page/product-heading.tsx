import { ExternalLinkIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { FavouriteButton } from "@/components/favourite-button";
import { PillLink } from "@/components/pill-button";
import { ProductImage, ProductShadow } from "@/components/product-image";
import { NotSoldHere } from "@/components/product-page/not-sold-here";
import { PriceTag } from "@/components/product-page/price-tag";
import { ProductBreadcrumb } from "@/components/product-page/product-breadcrumb";
import { formatProductName } from "@/lib/format";
import type { ProductDetails } from "@/lib/product-details";
import type { ProductPromotion } from "@/lib/product-promotions";
import type { StorePrice } from "@/lib/store-prices";
import { cn } from "@/lib/utils";

export function ProductHeading({
  product,
  promotions,
  storePrices,
  storeName,
}: {
  product: ProductDetails;
  promotions: ProductPromotion[];
  storePrices: StorePrice[];
  storeName: string;
}) {
  const t = useTranslations("product-page");
  const name = formatProductName(product.brand, product.name);
  return (
    <section className="bg-brand">
      <div className="wrap grid grid-cols-[minmax(0,1fr)] pt-1 pb-6 [grid-template-areas:'title'_'photo'_'price'] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-x-10 md:pt-2 md:pb-11 md:[grid-template-areas:'photo_title'_'photo_price'] lg:gap-x-14">
        <div className="[grid-area:title] md:self-end">
          <ProductBreadcrumb aisle={product.aisle} />
          <h1 className="text-4xl leading-display wrap-anywhere sm:text-5xl lg:text-6xl">
            {name}
          </h1>
          <p className="mt-2 text-xl sm:text-2xl">{product.content}</p>
        </div>
        <div className="mt-4 mb-10 [grid-area:photo] md:my-0 md:self-center">
          <ProductImage
            src={product.cutout ?? product.image}
            alt={name}
            preload
            className="mx-auto h-56 w-full object-bottom md:h-64 lg:h-88 xl:h-110"
          />
          <ProductShadow
            className={cn(
              "-mt-3 h-7 from-foreground/45 md:h-9",
              !product.cutout && "invisible",
            )}
          />
        </div>
        <div className="[grid-area:price] md:mt-8">
          {product.price ? (
            <PriceTag
              price={product.price}
              isWeightArticle={product.isWeightArticle}
              promotions={promotions}
            />
          ) : (
            <NotSoldHere
              storePrices={storePrices}
              storeName={storeName}
              lastSale={product.lastSale}
            />
          )}
          <div className="mt-4 flex flex-wrap gap-2.5">
            <FavouriteButton
              productId={product.id}
              productName={name}
              variant="outline"
              className="size-14 border-2 border-foreground"
            />
            <PillLink
              href={`https://www.colruyt.be/nl/producten/${product.articleNumber}`}
              target="_blank"
              rel="noreferrer"
              variant="outline"
              className="border-2 border-foreground"
            >
              {t("view-at-colruyt")}
              <ExternalLinkIcon />
            </PillLink>
          </div>
        </div>
      </div>
    </section>
  );
}
