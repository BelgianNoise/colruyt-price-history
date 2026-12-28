"use client";

import { LoaderCircleIcon, SearchIcon, XIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useTransition } from "react";
import { useProductFilters } from "@/components/product-filters/use-product-filters";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/shadcn/input-group";
import {
  cleanSearch,
  filtersHref,
  PRODUCTS_PER_PAGE,
  readFilters,
  type FilteredPage,
} from "@/lib/product-filters";
import { cn } from "@/lib/utils";

const TYPING_PAUSE_MS = 300;

type SearchFieldProps = {
  page: FilteredPage;
  label: string;
  placeholder: string;
  className?: string;
  groupClassName?: string;
  inputClassName?: string;
};

export function SearchField({
  page,
  label,
  placeholder,
  className,
  groupClassName,
  inputClassName,
}: SearchFieldProps) {
  const t = useTranslations("search-field");
  const router = useRouter();
  const { search: currentSearch } = useProductFilters();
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
    const current = readFilters(new URLSearchParams(location.search));
    startSearch(() =>
      router.replace(
        filtersHref(page, { ...current, search, limit: PRODUCTS_PER_PAGE }),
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
      action={page}
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        search();
      }}
      className={className}
    >
      <InputGroup className={groupClassName}>
        <InputGroupAddon className="pl-0 text-foreground">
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
          aria-label={label}
          placeholder={placeholder}
          className={cn("peer h-full", inputClassName)}
        />
        <InputGroupAddon
          align="inline-end"
          className="p-0 peer-placeholder-shown:invisible has-[>button]:mr-0"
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
