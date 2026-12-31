import {
  useController,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import { CustomSwitch } from "@/components/forms/custom-switch";
import { cn } from "@/lib/utils";

export function SwitchField<Values extends FieldValues>({
  control,
  name,
  label,
  className,
}: {
  control: Control<Values>;
  name: FieldPath<Values>;
  label: string;
  className?: string;
}) {
  const {
    field: { value, onChange },
  } = useController({ control, name });
  return (
    <label
      className={cn(
        "flex w-fit items-center gap-2.5 py-1 font-medium",
        className,
      )}
    >
      <CustomSwitch checked={value} onCheckedChange={onChange} />
      {label}
    </label>
  );
}
