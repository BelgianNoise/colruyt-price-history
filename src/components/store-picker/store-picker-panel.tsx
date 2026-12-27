"use client";

import { CheckIcon, MapPinIcon, SearchIcon, XIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState, type ComponentProps } from "react";
import {
  distanceInKm,
  findStores,
  sortByDistance,
  type Position,
} from "@/components/store-picker/find-stores";
import { StoreMap } from "@/components/store-picker/store-map";
import { Button, buttonVariants } from "@/components/shadcn/button";
import { DialogClose, DialogTitle } from "@/components/shadcn/dialog";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/shadcn/empty";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/shadcn/input-group";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/shadcn/item";
import { CONTACT_EMAIL } from "@/lib/site";
import type { Store } from "@/lib/stores";
import { cn } from "@/lib/utils";

const MAX_OTHER_STORES = 6;

type StorePickerPanelProps = {
  storeId: string;
  isChoosing: boolean;
  failed: boolean;
  onChoose: (storeId: string) => void;
};

export function StorePickerPanel({
  storeId,
  isChoosing,
  failed,
  onChoose,
}: StorePickerPanelProps) {
  const t = useTranslations("store-picker");
  const [stores, setStores] = useState<Store[]>([]);
  const [loadingFailed, setLoadingFailed] = useState(false);
  const [search, setSearch] = useState("");
  const [position, setPosition] = useState<Position | null>(null);
  const [locatingFailed, setLocatingFailed] = useState(false);

  useEffect(() => {
    fetch("/api/stores")
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then(setStores, () => setLoadingFailed(true));
  }, []);

  function locate() {
    setLocatingFailed(false);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setPosition({ latitude: coords.latitude, longitude: coords.longitude });
        setSearch("");
      },
      () => setLocatingFailed(true),
    );
  }

  const current = stores.find((store) => store.id === storeId);
  const found = findStores(
    position ? sortByDistance(stores, position) : stores,
    search,
  );
  const enabled = found.filter((s) => s.enabled && s.id !== storeId);
  const isSearching = search.trim() !== "" || position !== null;
  const others = isSearching
    ? found.filter((store) => !store.enabled).slice(0, MAX_OTHER_STORES)
    : [];
  const distance = (store: Store) =>
    position && t("distance", { km: Math.round(distanceInKm(position, store)) });
  const requestLink = ({ name, id }: Store) =>
    `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t("request.mail-subject", { store: name, id }))}`;

  return (
    <>
      <div className="flex min-h-0 min-w-0 flex-1 flex-col md:basis-100">
        <div className="px-4 pt-4 md:px-7 md:pt-6">
          <div className="flex items-center justify-between gap-3">
            <DialogTitle className="text-4xl leading-none font-black tracking-tight">
              {t("title")}
            </DialogTitle>
            <CloseButton className="-mr-2.5 md:hidden" />
          </div>
          <p className="mt-2 mb-4 text-lg leading-snug text-muted-foreground">
            {t("intro")}
          </p>
          <InputGroup className="h-13 rounded-full border-2">
            <InputGroupAddon className="pl-4.5 text-foreground">
              <SearchIcon className="size-5" />
            </InputGroupAddon>
            <InputGroupInput
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label={t("search-label")}
              placeholder={t("search-placeholder")}
              className="h-full pr-4.5 text-xl md:text-xl"
            />
          </InputGroup>
          <Button
            variant="link"
            onClick={locate}
            className="h-12 gap-2 px-0 text-lg font-bold text-brand-text"
          >
            <MapPinIcon className="size-5" />
            {t("near-me")}
          </Button>
          <div role="status">
            {(failed || loadingFailed || locatingFailed) && (
              <p className="pb-3 text-base leading-snug text-deal">
                {loadingFailed && `${t("loading-failed")} `}
                {failed && `${t("choosing-failed")} `}
                {locatingFailed && t("locating-failed")}
              </p>
            )}
          </div>
        </div>

        {current && (
          <div className="flex-none bg-accent md:mx-3">
            <StoreItem store={current}>
              <CheckIcon className="size-5" />
              <b>{t("current-store")}</b>
            </StoreItem>
          </div>
        )}

        <div className="min-h-0 flex-1 overflow-y-auto pb-2 md:px-3">
          <ul>
            {enabled.map((store) => (
              <li key={store.id} className="border-b">
                <StoreItem
                  store={store}
                  render={
                    <button
                      onClick={() => onChoose(store.id)}
                      disabled={isChoosing}
                    />
                  }
                  className="hover:bg-muted disabled:opacity-60"
                >
                  {distance(store)}
                </StoreItem>
              </li>
            ))}
          </ul>

          {others.length > 0 && (
            <div className="mx-3 my-3.5 overflow-hidden rounded-md bg-muted">
              <p className="px-4 pt-3.5 pb-3 text-base leading-snug text-muted-foreground">
                <b className="text-lg font-extrabold text-foreground">
                  {t("request.title")}
                </b>
                <br />
                {t("request.text")}
              </p>
              <ul>
                {others.map((store) => (
                  <li key={store.id} className="border-t">
                    <StoreItem store={store} className="pr-3 text-muted-foreground">
                      {distance(store)}
                      <a
                        href={requestLink(store)}
                        aria-label={t("request.button-label", {
                          store: store.name,
                        })}
                        className={cn(
                          buttonVariants({ variant: "outline" }),
                          "h-11 rounded-full px-4 text-base font-extrabold text-foreground",
                        )}
                      >
                        {t("request.button")}
                      </a>
                    </StoreItem>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {stores.length > 0 && found.length === 0 && (
            <Empty>
              <EmptyHeader>
                <EmptyTitle className="text-xl font-extrabold">
                  {t("nothing-found.title")}
                </EmptyTitle>
                <EmptyDescription className="text-lg leading-snug">
                  {t("nothing-found.text")}
                </EmptyDescription>
              </EmptyHeader>
            </Empty>
          )}
        </div>

        <p className="border-t px-4 pt-3.5 pb-4 text-base leading-snug text-muted-foreground md:px-7">
          {t("remembered")}
        </p>
      </div>

      <div className="relative hidden min-w-0 flex-1 basis-125 flex-col justify-center bg-accent px-6 pt-14 pb-6 md:flex">
        <StoreMap stores={stores} storeId={storeId} onChoose={onChoose} />
        <CloseButton className="absolute top-3.5 right-3.5 bg-background" />
      </div>
    </>
  );
}

function StoreItem({
  store,
  className,
  children,
  ...props
}: ComponentProps<typeof Item> & { store: Store }) {
  return (
    <Item
      {...props}
      className={cn(
        "min-h-15.5 flex-nowrap gap-3 rounded-none border-0 px-4 py-2 text-left",
        className,
      )}
    >
      <ItemContent className="gap-0">
        <ItemTitle className="line-clamp-none text-lg leading-tight font-extrabold">
          {store.name}
        </ItemTitle>
        <ItemDescription className="line-clamp-none text-base leading-tight">
          {store.street}, {store.postalCode} {store.city}
        </ItemDescription>
      </ItemContent>
      <ItemActions className="text-base whitespace-nowrap">
        {children}
      </ItemActions>
    </Item>
  );
}

function CloseButton({ className }: { className?: string }) {
  const t = useTranslations("store-picker");
  return (
    <DialogClose
      aria-label={t("close")}
      render={<Button variant="ghost" />}
      className={cn("size-11 rounded-full", className)}
    >
      <XIcon className="size-6" />
    </DialogClose>
  );
}
