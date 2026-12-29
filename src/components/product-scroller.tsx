import { useTranslations } from "next-intl";
import { ProductCard } from "@/components/product-card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/shadcn/carousel";
import type { Product } from "@/lib/products";

const buttonClassName =
  "top-25 bottom-auto my-0 hidden size-11 border-2 border-foreground bg-card sm:inline-flex sm:disabled:hidden [&_svg]:size-6!";

export function ProductScroller({ products }: { products: Product[] }) {
  const t = useTranslations("product-scroller");
  return (
    <Carousel opts={{ slidesToScroll: "auto" }} className="-mx-4 sm:-mr-px">
      <CarouselContent className="ml-0">
        {products.map((product) => (
          <CarouselItem
            key={product.id}
            className="basis-67 pr-px last:mr-4 sm:basis-1/2 sm:last:mr-0 lg:basis-1/4"
          >
            <ProductCard product={product} className="h-full" />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious
        aria-label={t("previous")}
        className={`${buttonClassName} -left-1.5`}
      />
      <CarouselNext
        aria-label={t("next")}
        className={`${buttonClassName} -right-5.5`}
      />
    </Carousel>
  );
}
