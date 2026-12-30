"use client";

import { HeartIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ComponentProps } from "react";
import { useUserData } from "@/components/account/user-data-provider";
import { Button } from "@/components/shadcn/button";
import { cn } from "@/lib/utils";

export function FavouriteButton({
  productId,
  productName,
  variant = "ghost",
  className,
}: {
  productId: string;
  productName: string;
  className?: string;
} & Pick<ComponentProps<typeof Button>, "variant">) {
  const t = useTranslations("favourite-button");
  const { favouriteProductIds, addFavourite, removeFavourite } = useUserData();
  const isFavourite = favouriteProductIds.includes(productId);
  return (
    <Button
      variant={variant}
      onClick={() =>
        isFavourite ? removeFavourite(productId) : addFavourite(productId)
      }
      aria-label={t(isFavourite ? "remove" : "add", { name: productName })}
      className={cn("size-11 rounded-full p-0", className)}
    >
      <HeartIcon
        className={cn("size-6", isFavourite && "fill-current text-deal")}
      />
    </Button>
  );
}
