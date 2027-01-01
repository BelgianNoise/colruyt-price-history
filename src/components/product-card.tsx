import Link from "next/link";
import { useTranslations } from "next-intl";
import { DealCondition } from "@/components/deal-condition";
import { DiscountBadge } from "@/components/discount-badge";
import { FavouriteButton } from "@/components/favourite-button";
import { ProductImage, ProductShadow } from "@/components/product-image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/shadcn/card";
import { formatEuro, formatProductName } from "@/lib/format";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

export function ProductCard({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  const t = useTranslations("deal");
  const { percentOff } = product;
  const isDeal = percentOff !== null;
  const name = formatProductName(product.brand, product.name);
  return (
    <Card
      className={cn(
        "relative overflow-visible rounded border ring-0 [--card-spacing:--spacing(4.5)]",
        className,
      )}
    >
      {isDeal && (
        <DiscountBadge
          percent={percentOff}
          className="absolute top-4 -left-2 text-2xl"
        />
      )}
      <Link
        href={`/product/${product.id}`}
        prefetch={false}
        className="group flex flex-1 flex-col gap-3"
      >
        <CardContent>
          <ProductImage
            src={product.cutout ?? product.image}
            alt=""
            className="mx-auto mt-6.5 h-40 w-5/6 object-bottom"
          />
          <ProductShadow className={cn(!product.cutout && "invisible")} />
        </CardContent>
        <CardHeader className="flex-1 content-start gap-0">
          <CardTitle className="text-xl leading-tight font-extrabold group-hover:underline">
            {name}
          </CardTitle>
          <CardDescription className="text-xl leading-tight">
            {product.content}
          </CardDescription>
        </CardHeader>
        <CardFooter className="mx-(--card-spacing) items-end justify-between gap-2 rounded-none border-foreground bg-transparent px-0 pt-3 pb-4">
          {isDeal && (
            <span className="text-base leading-tight text-muted-foreground">
              {t("usual-price")}
              <br />
              {formatEuro(product.usualPrice)}
            </span>
          )}
          <span
            className={cn(
              "ml-auto text-right leading-none whitespace-nowrap",
              isDeal && "text-deal",
            )}
          >
            <span className="text-base font-bold">
              <DealCondition
                minQuantity={product.minQuantity}
                isWeightArticle={product.isWeightArticle}
              />
            </span>
            <br />
            <b className="text-4xl leading-none font-black tracking-tight">
              {formatEuro(product.price)}
            </b>
          </span>
        </CardFooter>
      </Link>
      <FavouriteButton
        productId={product.id}
        productName={name}
        className="absolute top-2 right-1.5"
      />
    </Card>
  );
}
