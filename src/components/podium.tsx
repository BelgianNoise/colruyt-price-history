import Link from "next/link";
import { useTranslations } from "next-intl";
import { DealCondition } from "@/components/deal-condition";
import { DiscountBadge } from "@/components/discount-badge";
import { ProductCutout, ProductShadow } from "@/components/product-image";
import type { Deal } from "@/lib/deals";
import { formatEuro, formatProductName } from "@/lib/format";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    order: "order-2",
    block: "min-h-68 sm:min-h-76",
    image: "h-28 sm:h-44",
    number: "text-5xl lg:text-7xl xl:text-8xl",
    price: "sm:text-4xl xl:text-6xl",
  },
  {
    order: "order-1",
    block: "min-h-56",
    image: "h-32 sm:h-44",
    number: "text-3xl lg:text-5xl",
    price: "sm:text-4xl xl:text-5xl",
  },
  {
    order: "order-3",
    block: "min-h-52 sm:min-h-48",
    image: "h-28 sm:h-36",
    number: "text-3xl lg:text-4xl",
    price: "sm:text-4xl xl:text-5xl",
  },
];

export function Podium({ deals }: { deals: Deal[] }) {
  const t = useTranslations("podium");
  return (
    <div>
      <h2 className="mb-3 text-center text-2xl">
        {t("title")}
      </h2>
      <ol className="flex items-end">
        {deals.map((deal, index) => (
          <li
            key={deal.id}
            className={cn("min-w-0 flex-1", STEPS[index].order)}
          >
            <PodiumStep deal={deal} place={index + 1} />
          </li>
        ))}
      </ol>
    </div>
  );
}

function PodiumStep({ deal, place }: { deal: Deal; place: number }) {
  const step = STEPS[place - 1];
  const name = formatProductName(deal.brand, deal.name);
  return (
    <Link href={`/product/${deal.id}`} prefetch={false} className="block">
      <ProductCutout
        src={deal.image}
        alt=""
        preload
        className={cn("mx-auto w-11/12 object-bottom", step.image)}
      />
      <ProductShadow className="w-5/6 from-foreground/50" />
      <span
        className={cn(
          "-mt-1 flex flex-col items-center gap-2 bg-background px-1 pt-3.5 sm:px-2 pb-4.5 text-center",
          step.block,
        )}
      >
        <span className={cn("font-black text-brand", step.number, "leading-display")}>
          {place}
        </span>
        <span
          className={cn(
            "text-3xl font-black tracking-tight whitespace-nowrap text-deal",
            step.price,
            "leading-display",
          )}
        >
          {formatEuro(deal.price)}
        </span>
        <DiscountBadge percent={deal.percentOff} className="text-lg" />
        <span className="max-w-full text-sm leading-tight sm:text-base">
          <b className="line-clamp-3 font-extrabold hyphens-auto [overflow-wrap:anywhere]">
            {name}
          </b>
          <DealCondition
            minQuantity={deal.minQuantity}
            isWeightArticle={deal.isWeightArticle}
          />
        </span>
      </span>
    </Link>
  );
}
