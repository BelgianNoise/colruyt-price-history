import type { ComponentProps } from "react";
import { Switch } from "@/components/shadcn/switch";

export function CustomSwitch(
  props: Omit<ComponentProps<typeof Switch>, "className" | "size">,
) {
  return (
    <Switch
      {...props}
      className="align-middle data-checked:bg-brand data-unchecked:border-muted-foreground/60 data-[size=default]:h-5.5 data-[size=default]:w-10 dark:data-unchecked:bg-transparent *:data-[slot=switch-thumb]:size-5! *:data-[slot=switch-thumb]:data-checked:bg-white! *:data-[slot=switch-thumb]:data-unchecked:scale-75 *:data-[slot=switch-thumb]:data-unchecked:bg-muted-foreground!"
    />
  );
}
