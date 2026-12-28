"use client";

import { ChevronDownIcon, XIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { PillButton } from "@/components/pill-button";
import { AisleCheckboxes } from "@/components/product-filters/aisle-checkboxes";
import { Button } from "@/components/shadcn/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/shadcn/dialog";
import {
  filtersHref,
  PRODUCTS_PER_PAGE,
  type FilteredPage,
  type ProductFilters,
} from "@/lib/product-filters";
import type { Aisle } from "@/lib/products";

export function AisleSheet({
  page,
  aisles,
  filters,
}: {
  page: FilteredPage;
  aisles: Aisle[];
  filters: ProductFilters;
}) {
  const t = useTranslations("aisles");
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(filters.aisles);
  const count = aisles
    .filter(({ id }) => selected.length === 0 || selected.includes(id))
    .reduce((sum, aisle) => sum + aisle.count, 0);
  const activeCount = filters.aisles.length;

  function changeOpen(nextOpen: boolean) {
    setOpen(nextOpen);
    setSelected(filters.aisles);
  }

  function show() {
    setOpen(false);
    router.push(
      filtersHref(page, { ...filters, aisles: selected, limit: PRODUCTS_PER_PAGE }),
      { scroll: false },
    );
  }

  return (
    <Dialog open={open} onOpenChange={changeOpen}>
      <DialogTrigger
        render={<Button variant={activeCount > 0 ? "default" : "outline"} />}
        className="h-12 gap-2 rounded border-input px-3 text-lg [grid-area:aisles] sm:h-13 lg:hidden"
      >
        {t("title")}
        {activeCount > 0 && (
          <span className="flex size-6 items-center justify-center rounded-full bg-background text-base font-black text-foreground">
            {activeCount}
            <span className="sr-only">
              {" "}
              {t("chosen-count", { count: activeCount })}
            </span>
          </span>
        )}
        <ChevronDownIcon className="size-4.5" />
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        className="top-auto bottom-0 left-0 flex max-h-[85dvh] max-w-none translate-x-0 translate-y-0 flex-col gap-0 rounded-b-none p-0 text-lg sm:max-w-none data-open:slide-in-from-bottom data-open:zoom-in-100 data-closed:slide-out-to-bottom data-closed:zoom-out-100"
      >
        <div className="flex items-center justify-between py-3 pr-2 pl-4">
          <DialogTitle className="text-3xl leading-none font-black tracking-tight">
            {t("title")}
          </DialogTitle>
          <DialogClose
            aria-label={t("close")}
            render={<Button variant="ghost" />}
            className="size-11"
          >
            <XIcon className="size-6" />
          </DialogClose>
        </div>
        <AisleCheckboxes
          aisles={aisles}
          selected={selected}
          onChange={setSelected}
          className="min-h-0 flex-1 overflow-y-auto px-4"
        />
        <div className="flex gap-2.5 border-t p-4">
          <PillButton variant="outline" onClick={() => setSelected([])}>
            {t("clear")}
          </PillButton>
          <PillButton onClick={show} className="flex-1">
            {t(page === "/promos" ? "show-promos" : "show-products", { count })}
          </PillButton>
        </div>
      </DialogContent>
    </Dialog>
  );
}
