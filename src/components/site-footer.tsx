import { ChevronRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { StorePickerButton } from "@/components/store-picker/store-picker";
import { countProducts, getLastPriceDay } from "@/lib/catalogue";
import {
  CONTACT_EMAIL,
  NAVIGATION,
  PRIVACY_PATH,
  REPOSITORY_URL,
} from "@/lib/site";
import type { Store } from "@/lib/stores";
import logo from "../../brand/logo-on-dark.svg";

const LINK =
  "inline-flex min-h-11 items-center gap-1 text-left text-xl font-bold hover:underline";

export async function SiteFooter({ store }: { store: Store }) {
  const t = await getTranslations("site-footer");
  const tNavigation = await getTranslations("navigation");
  const tSite = await getTranslations("site");
  const [productCount, lastPriceDay] = await Promise.all([
    countProducts(),
    getLastPriceDay(store.id),
  ]);
  return (
    <footer className="bg-foreground text-white">
      <div className="wrap py-12 sm:py-15">
        <div className="grid gap-x-14 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="max-w-sm text-2xl leading-tight font-extrabold text-balance">
              {t("product-count", { count: productCount })}
            </p>
            <p className="mt-3.5 text-lg text-white/80">
              {lastPriceDay
                ? t("last-prices", { day: new Date(lastPriceDay) })
                : t("no-prices-yet", { store: store.name })}
            </p>
          </div>
          <nav aria-label={t("menu")} className="flex flex-col items-start">
            {NAVIGATION.map(({ key, href }) => (
              <Link key={href} href={href} className={LINK}>
                {tNavigation(key)}
              </Link>
            ))}
            <StorePickerButton className="text-left text-xl whitespace-normal text-white">
              {t("choose-other-store", { store: store.name })}
            </StorePickerButton>
          </nav>
          <div className="flex flex-col items-start">
            <a href={`mailto:${CONTACT_EMAIL}`} className={LINK}>
              {CONTACT_EMAIL}
            </a>
            <a href={REPOSITORY_URL} className={LINK}>
              {t("source-code")}
              <ChevronRightIcon className="size-5" />
            </a>
            <Link href={PRIVACY_PATH} className={LINK}>
              {t("privacy")}
            </Link>
            <div className="mt-2 max-w-md space-y-3 text-base text-white/80">
              <p>{t("discount-explanation")}</p>
              <p>{t("disclaimer")}</p>
            </div>
          </div>
        </div>
        <Image
          src={logo}
          alt={tSite("alternative-name")}
          className="mt-12 h-24 w-auto sm:mt-15 sm:h-36"
        />
      </div>
    </footer>
  );
}
