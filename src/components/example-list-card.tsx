import { useTranslations } from "next-intl";
import { ProductImage } from "@/components/product-image";
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/shadcn/card";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemMedia,
  ItemTitle,
} from "@/components/shadcn/item";
import { formatEuro, formatPriceChange } from "@/lib/format";
import { cn } from "@/lib/utils";

// Made up, but close to real prices: about 2.5% more expensive than a year earlier.
const PRODUCTS = [
  {
    name: "coffee",
    quantity: 1,
    price: 4.89,
    change: 0.34,
    image: "https://static.colruytgroup.com/images/500x500sq/std.lang.all/29/08/asset-4042908.jpg",
  },
  {
    name: "chocolate",
    quantity: 1,
    price: 4.45,
    change: 0.46,
    image: "https://static.colruytgroup.com/images/500x500sq/std.lang.all/49/53/asset-3994953.jpg",
  },
  {
    name: "bread",
    quantity: 2,
    price: 3.38,
    change: 0,
    image: "https://static.colruytgroup.com/images/500x500sq/std.lang.all/86/71/asset-368671.jpg",
  },
  {
    name: "eggs",
    quantity: 1,
    price: 2.09,
    change: -0.22,
    image: "https://static.colruytgroup.com/images/500x500sq/std.lang.all/19/45/asset-3331945.jpg",
  },
  {
    name: "cola",
    quantity: 4,
    price: 7.12,
    change: -0.04,
    image: "https://static.colruytgroup.com/images/500x500sq/std.lang.all/33/21/asset-4193321.jpg",
  },
] as const;

const total = PRODUCTS.reduce((sum, { price }) => sum + price, 0);
const totalChange = PRODUCTS.reduce((sum, { change }) => sum + change, 0);

export function ExampleListCard() {
  const t = useTranslations("example-list");
  return (
    <Card className="gap-0 rounded pt-5 text-lg shadow-xl ring-0 shadow-foreground/15 [--card-spacing:--spacing(4.5)] sm:pt-6 sm:[--card-spacing:--spacing(6.5)]">
      <CardHeader>
        <CardTitle className="text-2xl font-black">{t("title")}</CardTitle>
        <CardAction className="self-center text-base text-muted-foreground">
          {t("example")}
        </CardAction>
      </CardHeader>
      <CardContent>
        <ul className="mt-3 border-t border-foreground">
          {PRODUCTS.map(({ name, quantity, price, change, image }) => (
            <Item
              key={name}
              render={<li />}
              className="min-h-14.5 flex-nowrap gap-3 rounded-none border-0 border-b border-border p-0"
            >
              <ItemMedia>
                <ProductImage src={image} alt="" className="size-12" />
              </ItemMedia>
              <ItemContent className="min-w-0 wrap-anywhere">
                <ItemTitle className="line-clamp-none text-lg leading-tight font-normal">
                  {quantity > 1 && `${quantity}× `}
                  {t(`products.${name}`)}
                </ItemTitle>
              </ItemContent>
              <ItemActions className="gap-3 text-lg font-bold whitespace-nowrap">
                {formatEuro(price)}
                <span
                  className={cn(
                    "w-14 text-right",
                    change > 0 && "text-deal",
                    change < 0 && "text-saving",
                  )}
                >
                  {formatPriceChange(change)}
                </span>
              </ItemActions>
            </Item>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="items-end justify-between gap-3 border-0 bg-transparent pt-4 pb-5">
        <span className="leading-tight">
          {t.rich("price-change", {
            amount: formatEuro(totalChange),
            br: () => <br />,
          })}
        </span>
        <span className="text-5xl leading-display font-black tracking-tight sm:text-6xl">
          {formatEuro(total)}
        </span>
      </CardFooter>
    </Card>
  );
}
