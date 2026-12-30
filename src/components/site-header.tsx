"use client";

import { useAuth } from "@clerk/nextjs";
import { MapPinIcon, MenuIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Suspense } from "react";
import { AccountButton } from "@/components/account/account-button";
import { useLoginPanel } from "@/components/account/use-login-panel";
import { CurrentSiteNavigation } from "@/components/current-site-navigation";
import { Button } from "@/components/shadcn/button";
import { SiteNavigation } from "@/components/site-navigation";
import { StorePickerButton } from "@/components/store-picker/store-picker";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/shadcn/dropdown-menu";
import { NAVIGATION } from "@/lib/site";
import logo from "../../brand/logo-on-orange.svg";

export function SiteHeader({ storeName }: { storeName: string }) {
  const t = useTranslations("site-header");
  const tNavigation = useTranslations("navigation");
  const tSite = useTranslations("site");
  const tAccount = useTranslations("account");
  const { isSignedIn } = useAuth();
  const openLoginPanel = useLoginPanel();
  return (
    <header className="bg-brand">
      <div className="wrap flex min-h-17 items-center gap-x-4 sm:min-h-21 sm:gap-x-8">
        <Link href="/" className="flex min-h-11 flex-none items-center">
          <Image
            src={logo}
            alt={t("home", { name: tSite("alternative-name") })}
            preload
            className="h-10 w-auto sm:h-15"
          />
        </Link>
        {/* Reading the current page has to wait for the address. Without Suspense
            the whole page would wait, and no placeholders would be shown. */}
        <Suspense fallback={<SiteNavigation />}>
          <CurrentSiteNavigation />
        </Suspense>
        <StorePickerButton className="ml-auto min-w-0 text-lg sm:text-xl">
          <MapPinIcon className="size-5 flex-none" />
          <span className="truncate">
            <span className="sr-only">{t("store")} </span>
            {storeName}
          </span>
        </StorePickerButton>
        <AccountButton />
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger
            aria-label={t("menu")}
            render={<Button variant="ghost" />}
            className="-mr-2.5 -ml-2 size-11 hover:bg-foreground/10 aria-expanded:bg-foreground/10 sm:hidden"
          >
            <MenuIcon className="size-6.5" strokeWidth={2.4} />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 p-2">
            {NAVIGATION.map(({ key, href }) => (
              <DropdownMenuItem
                key={href}
                className="min-h-11 px-3 text-xl font-bold"
                render={<Link href={href} />}
              >
                {tNavigation(key)}
              </DropdownMenuItem>
            ))}
            {!isSignedIn && (
              <DropdownMenuItem
                className="min-h-11 px-3 text-xl font-bold"
                onClick={openLoginPanel}
              >
                {tAccount("log-in")}
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
