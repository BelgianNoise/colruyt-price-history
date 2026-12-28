import { useFormatter } from "next-intl";
import { Checkbox } from "@/components/shadcn/checkbox";
import type { Aisle } from "@/lib/products";
import { cn } from "@/lib/utils";

export function AisleCheckboxes({
  aisles,
  selected,
  onChange,
  className,
}: {
  aisles: Aisle[];
  selected: string[];
  onChange: (selected: string[]) => void;
  className?: string;
}) {
  const format = useFormatter();
  const shown = aisles.filter(({ id, count }) => count > 0 || selected.includes(id));

  function change(id: string, isSelected: boolean) {
    const others = selected.filter((other) => other !== id);
    onChange(isSelected ? [...others, id] : others);
  }

  return (
    <ul className={className}>
      {shown.map(({ id, name, count }) => {
        const isSelected = selected.includes(id);
        return (
          <li key={id}>
            <label
              className={cn(
                "flex min-h-12 cursor-pointer items-center gap-3 py-1 leading-tight lg:min-h-11",
                isSelected && "font-extrabold",
              )}
            >
              <Checkbox
                checked={isSelected}
                onCheckedChange={(checked) => change(id, checked)}
                data-keep-focus={id}
                className="size-5.5 rounded-sm border-2"
              />
              <span className="flex-1">{name}</span>
              <span className="text-base font-normal text-muted-foreground">
                {format.number(count)}
              </span>
            </label>
          </li>
        );
      })}
    </ul>
  );
}
