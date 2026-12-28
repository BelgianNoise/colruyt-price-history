import type { ComponentProps } from "react";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/shadcn/item";
import type { Store } from "@/lib/stores";
import { cn } from "@/lib/utils";

export function StoreItem({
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
