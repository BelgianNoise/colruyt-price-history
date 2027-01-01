import Link from "next/link";
import { useTranslations } from "next-intl";
import { DealCondition } from "@/components/deal-condition";
import { DiscountBadge } from "@/components/discount-badge";
import { ProductImage } from "@/components/product-image";
import type { Deal } from "@/lib/deals";
import { formatEuro, formatProductName } from "@/lib/format";
import { cn } from "@/lib/utils";

const SLANTED = "-skew-x-5 sm:-skew-x-9";
const UPRIGHT = "skew-x-5 sm:skew-x-9";

const STEPS = [
  {
    order: "order-2 -mx-px",
    block: "min-h-56 sm:min-h-80 bg-deal text-white",
    image: "h-24 sm:h-36",
    price: "text-3xl sm:text-5xl lg:text-4xl xl:text-6xl",
    badge: "bg-white text-deal sm:text-2xl",
  },
  {
    order: "order-1",
    block: "min-h-48 sm:min-h-64 bg-background",
    image: "h-30 sm:h-44",
    price: "text-2xl sm:text-4xl lg:text-3xl xl:text-5xl text-deal",
    badge: "sm:text-xl",
  },
  {
    order: "order-3",
    block: "min-h-42 sm:min-h-56 bg-background",
    image: "h-26 sm:h-38",
    price: "text-2xl sm:text-4xl lg:text-3xl xl:text-5xl text-deal",
    badge: "sm:text-xl",
  },
];

export function Podium({ deals }: { deals: Deal[] }) {
  const t = useTranslations("podium");
  return (
    <div className="flex flex-col">
      <h2 className="z-10 order-last -mx-4 bg-foreground px-3 pt-4 pb-5 text-center text-xl text-background sm:-my-6 sm:mr-9 sm:ml-0 sm:flex sm:h-12 sm:-skew-x-9 sm:items-center sm:justify-center sm:py-0 sm:text-2xl">
        <span className="sm:skew-x-9">{t("title")}</span>
      </h2>
      <ol className="mr-4 flex items-end sm:mr-9">
        {deals.map((deal, index) => (
          <li
            key={deal.id}
            className={cn(
              "min-w-0 flex-1 origin-bottom",
              SLANTED,
              STEPS[index].order,
            )}
          >
            <PodiumStep deal={deal} step={STEPS[index]} />
          </li>
        ))}
      </ol>
    </div>
  );
}

function PodiumStep({
  deal,
  step,
}: {
  deal: Deal;
  step: (typeof STEPS)[number];
}) {
  const name = formatProductName(deal.brand, deal.name);
  return (
    <Link href={`/product/${deal.id}`} prefetch={false} className="block">
      <ProductImage
        src={deal.cutout ?? deal.image}
        alt=""
        preload
        className={cn("mx-auto w-11/12 origin-bottom object-bottom", step.image, UPRIGHT)}
      />
      <span className={cn("block px-1 py-4 sm:px-4 sm:pt-6 sm:pb-10", step.block)}>
        <span
          className={cn(
            "flex flex-col items-center gap-2 text-center sm:gap-3",
            UPRIGHT,
          )}
        >
          <span
            className={cn(
              "font-black tracking-tight whitespace-nowrap",
              step.price,
              "leading-display",
            )}
          >
            {formatEuro(deal.price)}
          </span>
          <DiscountBadge percent={deal.percentOff} className={step.badge} />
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
      </span>
    </Link>
  );
}
