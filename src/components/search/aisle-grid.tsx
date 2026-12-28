import { ShoppingBasketIcon } from "lucide-react";
import Link from "next/link";
import { useFormatter, useTranslations } from "next-intl";
import { ProductImage } from "@/components/product-image";
import type { AisleWithPhoto } from "@/lib/aisles";
import { filtersHref, NO_FILTERS } from "@/lib/product-filters";

export function AisleGrid({ aisles }: { aisles: AisleWithPhoto[] }) {
  const t = useTranslations("search-page");
  const format = useFormatter();
  return (
    <section>
      <h2 className="mb-4 text-4xl sm:mb-6 sm:text-5xl">{t("aisles-title")}</h2>
      <ul className="grid overflow-hidden rounded border bg-card sm:grid-cols-2 lg:grid-cols-3">
        {aisles.map(({ id, name, count, photo }) => (
          <li key={id} className="-mr-px -mb-px border-r border-b">
            <Link
              href={filtersHref("/zoeken", { ...NO_FILTERS, aisles: [id] })}
              prefetch={false}
              className="group flex h-full items-center gap-3.5 px-3.5 py-2.5 sm:gap-4.5 sm:px-4.5 sm:py-3.5"
            >
              {photo && id !== "other" ? (
                <ProductImage
                  src={photo}
                  alt=""
                  className="size-13 flex-none sm:size-18"
                />
              ) : (
                <span className="flex size-13 flex-none items-center justify-center rounded bg-brand-soft text-brand-text sm:size-18">
                  <ShoppingBasketIcon className="size-1/2" />
                </span>
              )}
              <span className="flex-1 text-xl leading-tight font-extrabold group-hover:underline">
                {name}
              </span>
              <span className="text-muted-foreground">
                {format.number(count)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
