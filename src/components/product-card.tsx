import Link from "next/link";
import { useTranslations } from "next-intl";
import { DealCondition } from "@/components/deal-condition";
import { DiscountBadge } from "@/components/discount-badge";
import { ProductCutout, ProductShadow } from "@/components/product-image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/shadcn/card";
import type { Deal } from "@/lib/deals";
import { formatEuro, formatProductName } from "@/lib/format";
import { cn } from "@/lib/utils";

export function ProductCard({
  deal,
  className,
}: {
  deal: Deal;
  className?: string;
}) {
  const t = useTranslations("deal");
  return (
    <Card
      className={cn(
        "relative overflow-visible rounded border ring-0 [--card-spacing:--spacing(4.5)]",
        className,
      )}
    >
      <DiscountBadge
        percent={deal.percentOff}
        className="absolute top-4 -left-2 text-2xl"
      />
      <Link
        href={`/product/${deal.id}`}
        prefetch={false}
        className="group flex flex-1 flex-col gap-3"
      >
        <CardContent>
          <ProductCutout
            src={deal.image}
            alt=""
            className="mx-auto mt-6.5 h-40 w-5/6 object-bottom"
          />
          <ProductShadow />
        </CardContent>
        <CardHeader className="flex-1 content-start gap-0">
          <CardTitle className="text-xl leading-tight font-extrabold group-hover:underline">
            {formatProductName(deal.brand, deal.name)}
          </CardTitle>
          <CardDescription className="text-xl leading-tight">
            {deal.content}
          </CardDescription>
        </CardHeader>
        <CardFooter className="mx-(--card-spacing) items-end justify-between gap-2 rounded-none border-foreground bg-transparent px-0 pt-3 pb-4">
          <span className="text-base leading-tight text-muted-foreground">
            {t("usual-price")}
            <br />
            {formatEuro(deal.usualPrice)}
          </span>
          <span className="text-right leading-none whitespace-nowrap text-deal">
            <span className="text-base font-bold">
              <DealCondition
                minQuantity={deal.minQuantity}
                isWeightArticle={deal.isWeightArticle}
              />
            </span>
            <br />
            <b className="text-4xl leading-none font-black tracking-tight">
              {formatEuro(deal.price)}
            </b>
          </span>
        </CardFooter>
      </Link>
    </Card>
  );
}
