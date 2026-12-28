import { useTranslations } from "next-intl";
import { useState } from "react";
import { StoreItem } from "@/components/store-picker/store-item";
import { Button, buttonVariants } from "@/components/shadcn/button";
import { CONTACT_EMAIL } from "@/lib/site";
import type { Store } from "@/lib/stores";
import { cn } from "@/lib/utils";

const PILL = "h-11 rounded-full px-4 text-base font-extrabold";

type OtherStoresProps = {
  stores: Store[];
  distance: (store: Store) => string | null;
  onShowEnabled: () => void;
};

export function OtherStores({
  stores,
  distance,
  onShowEnabled,
}: OtherStoresProps) {
  const t = useTranslations("store-picker.request");
  const [openStoreId, setOpenStoreId] = useState<string | null>(null);

  const requestLink = ({ name, id }: Store) =>
    `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t("mail-subject", { store: name, id }))}`;

  return (
    <div className="mx-3 my-3.5 overflow-hidden rounded-md bg-muted">
      <p className="px-4 pt-3.5 pb-3 text-base leading-snug text-muted-foreground">
        <span className="text-lg font-extrabold text-foreground">
          {t("title")}
        </span>
        <br />
        {t("text")}
      </p>
      <ul>
        {stores.map((store) => {
          const isOpen = store.id === openStoreId;
          return (
            <li key={store.id} className="border-t">
              <StoreItem store={store} className="pr-3 text-muted-foreground">
                {distance(store)}
                <Button
                  variant="outline"
                  onClick={() => setOpenStoreId(isOpen ? null : store.id)}
                  aria-expanded={isOpen}
                  aria-label={t("button-label", { store: store.name })}
                  className={cn(PILL, "text-foreground")}
                >
                  {t("button")}
                </Button>
              </StoreItem>
              {isOpen && (
                <div className="px-4 pt-1 pb-4 text-base leading-snug">
                  <p>{t("tip")}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <Button onClick={onShowEnabled} className={PILL}>
                      {t("show-enabled")}
                    </Button>
                    <a
                      href={requestLink(store)}
                      aria-label={t("send-label", { store: store.name })}
                      className={cn(buttonVariants({ variant: "outline" }), PILL)}
                    >
                      {t("send")}
                    </a>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
