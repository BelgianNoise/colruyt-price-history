import Link from "next/link";
import { useTranslations } from "next-intl";
import { DealCondition } from "@/components/deal-condition";
import { DiscountBadge } from "@/components/discount-badge";
import { ProductImage } from "@/components/product-image";
import type { Deal } from "@/lib/deals";
import { formatEuro, formatProductName } from "@/lib/format";

export function ProductRow({ deal }: { deal: Deal }) {
  const t = useTranslations("deal");
  return (
    <article className="bg-card">
      <Link
        href={`/product/${deal.id}`}
        prefetch={false}
        className="group grid h-full grid-cols-[auto_minmax(0,1fr)_auto] gap-x-3.5 gap-y-2 p-3.5 [grid-template-areas:'image_name_name'_'image_usual_price'] sm:content-center sm:gap-x-4 sm:px-4.5 sm:[grid-template-areas:'image_name_price'_'image_usual_price']"
      >
        <ProductImage
          src={deal.image}
          alt=""
          className="size-19 self-center [grid-area:image] sm:size-21"
        />
        <span className="self-end leading-tight [grid-area:name]">
          <b className="text-xl leading-tight font-extrabold group-hover:underline">
            {formatProductName(deal.brand, deal.name)}
          </b>
          <br />
          <span className="text-base text-muted-foreground">
            {deal.content}
          </span>
        </span>
        <span className="flex flex-col items-start justify-end gap-x-3 gap-y-1 self-end text-base leading-tight text-muted-foreground [grid-area:usual] sm:flex-row sm:items-center sm:justify-start sm:self-start">
          <DiscountBadge percent={deal.percentOff} />
          {t("usual-price")} {formatEuro(deal.usualPrice)}
        </span>
        <span className="flex flex-col items-end justify-end gap-1 whitespace-nowrap text-deal [grid-area:price] sm:justify-center">
          <span className="text-base leading-none font-bold">
            <DealCondition
              minQuantity={deal.minQuantity}
              isWeightArticle={deal.isWeightArticle}
            />
          </span>
          <b className="text-4xl leading-none font-black tracking-tight">
            {formatEuro(deal.price)}
          </b>
        </span>
      </Link>
    </article>
  );
}
