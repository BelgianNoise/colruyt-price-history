"use client";

import { LoaderCircleIcon, SearchIcon, XIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useTransition } from "react";
import { usePromoFilters } from "@/components/promos/use-promo-filters";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/shadcn/input-group";
import {
  cleanSearch,
  promosHref,
  PROMOS_PER_PAGE,
  readPromoFilters,
} from "@/lib/promo-filters";

const TYPING_PAUSE_MS = 300;

export function PromoSearch() {
  const t = useTranslations("promos-page.search");
  const router = useRouter();
  const { search: currentSearch } = usePromoFilters();
  const input = useRef<HTMLInputElement>(null);
  const typingPause = useRef<number>(undefined);
  const [isSearching, startSearch] = useTransition();

  // Follows the URL (back button, "Alles wissen"), but not while someone types.
  useEffect(() => {
    if (input.current && input.current !== document.activeElement) {
      input.current.value = currentSearch;
    }
  }, [currentSearch]);

  useEffect(() => () => window.clearTimeout(typingPause.current), []);

  function search() {
    window.clearTimeout(typingPause.current);
    const search = cleanSearch(input.current?.value ?? "");
    // from the URL, because an aisle can be chosen during the pause
    const current = readPromoFilters(new URLSearchParams(location.search));
    startSearch(() =>
      router.replace(
        promosHref({ ...current, search, limit: PROMOS_PER_PAGE }),
        { scroll: false },
      ),
    );
  }

  function searchAfterPause() {
    window.clearTimeout(typingPause.current);
    typingPause.current = window.setTimeout(search, TYPING_PAUSE_MS);
  }

  function clear() {
    if (!input.current) return;
    input.current.value = "";
    input.current.focus();
    search();
  }

  return (
    <form
      action="/promos"
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        search();
      }}
      className="min-w-0 [grid-area:search]"
    >
      <InputGroup className="h-12 rounded sm:h-13">
        <InputGroupAddon className="pl-3.5 text-foreground">
          {isSearching ? (
            <LoaderCircleIcon className="size-5 animate-spin" />
          ) : (
            <SearchIcon className="size-5" />
          )}
        </InputGroupAddon>
        <InputGroupInput
          ref={input}
          name="q"
          defaultValue={currentSearch}
          onChange={searchAfterPause}
          enterKeyHint="search"
          autoComplete="off"
          aria-label={t("label")}
          placeholder={t("placeholder")}
          className="peer h-full text-lg sm:text-xl md:text-xl"
        />
        <InputGroupAddon
          align="inline-end"
          className="py-0 pr-1 peer-placeholder-shown:invisible has-[>button]:mr-0"
        >
          <InputGroupButton
            onClick={clear}
            aria-label={t("clear")}
            className="size-11"
          >
            <XIcon className="size-5" />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </form>
  );
}
