import { SearchIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/shadcn/input-group";

export function SearchForm() {
  const t = useTranslations("search-form");
  return (
    <form action="/zoeken" role="search">
      <InputGroup className="h-auto max-w-130 rounded-full border-0 bg-background p-1">
        <InputGroupInput
          name="q"
          type="search"
          required
          aria-label={t("label")}
          placeholder={t("placeholder")}
          className="h-13 pr-2 pl-5 text-xl sm:h-14 sm:pl-6 sm:text-2xl md:text-2xl"
        />
        <InputGroupAddon
          align="inline-end"
          className="p-0 has-[>button]:mr-0"
        >
          <InputGroupButton
            type="submit"
            variant="default"
            className="size-13 gap-2 rounded-full text-xl font-extrabold sm:h-14 sm:w-auto sm:px-6"
          >
            <span className="sr-only sm:not-sr-only">{t("button")}</span>
            <SearchIcon className="size-5.5" />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </form>
  );
}
