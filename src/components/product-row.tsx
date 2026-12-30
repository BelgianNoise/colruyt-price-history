import Link from "next/link";
import { useTranslations } from "next-intl";
import { DealCondition } from "@/components/deal-condition";
import { DiscountBadge } from "@/components/discount-badge";
import { FavouriteButton } from "@/components/favourite-button";
import { ProductImage } from "@/components/product-image";
import { formatEuro, formatProductName } from "@/lib/format";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

export function ProductRow({ product }: { product: Product }) {
  const t = useTranslations("deal");
  const { percentOff } = product;
  const isDeal = percentOff !== null;
  const name = formatProductName(product.brand, product.name);
  return (
    <article className="relative bg-card">
      <Link
        href={`/product/${product.id}`}
        prefetch={false}
        className="group grid h-full grid-cols-[auto_minmax(0,1fr)_auto] gap-x-3.5 gap-y-2 p-3.5 [grid-template-areas:'image_name_name'_'image_usual_price'] sm:content-center sm:gap-x-4 sm:pr-15 sm:pl-4.5 sm:[grid-template-areas:'image_name_price'_'image_usual_price']"
      >
        <ProductImage
          src={product.image}
          alt=""
          className="size-19 self-center [grid-area:image] sm:size-21"
        />
        <span className="self-end pr-9 leading-tight [grid-area:name] sm:pr-0">
          <b className="text-xl leading-tight font-extrabold group-hover:underline">
            {name}
          </b>
          <br />
          <span className="text-base text-muted-foreground">
            {product.content}
          </span>
        </span>
        <span className="flex flex-col items-start justify-end gap-x-3 gap-y-1 self-end text-base leading-tight text-muted-foreground [grid-area:usual] sm:flex-row sm:items-center sm:justify-start sm:self-start">
          {isDeal && (
            <>
              <DiscountBadge percent={percentOff} />
              {t("usual-price")} {formatEuro(product.usualPrice)}
            </>
          )}
        </span>
        <span
          className={cn(
            "flex flex-col items-end justify-end gap-1 whitespace-nowrap [grid-area:price] sm:justify-center",
            isDeal && "text-deal",
          )}
        >
          <span className="text-base leading-none font-bold">
            <DealCondition
              minQuantity={product.minQuantity}
              isWeightArticle={product.isWeightArticle}
            />
          </span>
          <b className="text-4xl leading-none font-black tracking-tight">
            {formatEuro(product.price)}
          </b>
        </span>
      </Link>
      <FavouriteButton
        productId={product.id}
        productName={name}
        className="absolute top-1 right-1 sm:inset-y-0 sm:right-2 sm:my-auto"
      />
    </article>
  );
}
