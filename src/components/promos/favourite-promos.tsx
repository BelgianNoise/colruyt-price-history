"use client";

import { useAuth } from "@clerk/nextjs";
import { LoaderCircleIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useLoginPanel } from "@/components/account/use-login-panel";
import { PillButton } from "@/components/pill-button";
import { PromoResults } from "@/components/promos/promo-results";
import { useFavouritePromos } from "@/components/promos/use-favourite-promos";
import type { ProductFilters } from "@/lib/product-filters";

export function FavouritePromos({ filters }: { filters: ProductFilters }) {
  const t = useTranslations("promos-page.favourites");
  const { isSignedIn } = useAuth();
  const openLoginPanel = useLoginPanel();
  const promos = useFavouritePromos(filters);

  if (promos) return <PromoResults filters={filters} promos={promos} />;
  return (
    <section className="[grid-area:results]">
      {isSignedIn === false ? (
        <>
          <p className="mb-5 sm:text-xl">{t("log-in-reason")}</p>
          <PillButton onClick={openLoginPanel}>{t("log-in")}</PillButton>
        </>
      ) : (
        <LoaderCircleIcon className="size-8 animate-spin" />
      )}
    </section>
  );
}
