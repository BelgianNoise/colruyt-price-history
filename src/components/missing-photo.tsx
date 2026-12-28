import { ImageIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

export function MissingPhoto({ className }: { className?: string }) {
  const t = useTranslations("product-image");
  return (
    <span className={cn("flex items-center justify-center", className)}>
      <span
        role="img"
        aria-label={t("no-photo")}
        className="flex aspect-square h-full items-center justify-center rounded bg-brand-soft text-brand-text"
      >
        <ImageIcon className="size-2/5" />
      </span>
    </span>
  );
}
