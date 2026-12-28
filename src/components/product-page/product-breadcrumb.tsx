import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/shadcn/breadcrumb";
import { filtersHref, NO_FILTERS } from "@/lib/product-filters";

const LINK =
  "flex min-h-11 items-center underline underline-offset-3 hover:text-foreground hover:decoration-2";

export function ProductBreadcrumb({
  aisle,
}: {
  aisle: { id: string; name: string };
}) {
  const t = useTranslations("product-page.breadcrumb");
  return (
    <Breadcrumb aria-label={t("label")}>
      <BreadcrumbList className="gap-x-1.5 gap-y-0 text-lg font-bold text-foreground">
        <BreadcrumbItem>
          <BreadcrumbLink className={LINK} render={<Link href="/zoeken" />}>
            {t("all-aisles")}
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink
            className={LINK}
            render={
              <Link
                href={filtersHref("/zoeken", {
                  ...NO_FILTERS,
                  aisles: [aisle.id],
                })}
                prefetch={false}
              />
            }
          >
            {aisle.name}
          </BreadcrumbLink>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
