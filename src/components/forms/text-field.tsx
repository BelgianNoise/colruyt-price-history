import { useId, type ComponentProps } from "react";
import {
  useController,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import { Input } from "@/components/shadcn/input";
import { cn } from "@/lib/utils";

export function TextField<Values extends FieldValues>({
  control,
  name,
  label,
  errorText,
  className,
  ...props
}: Pick<ComponentProps<typeof Input>, "type" | "placeholder" | "className"> & {
  control: Control<Values>;
  name: FieldPath<Values>;
  label: string;
  errorText?: string; // shown when the value is not valid
}) {
  const id = useId();
  const {
    field,
    fieldState: { invalid },
  } = useController({ control, name });
  return (
    <div className={cn("grid content-start gap-1.5", className)}>
      <label htmlFor={id} className="font-medium">
        {label}
      </label>
      <Input
        {...props}
        {...field}
        id={id}
        aria-invalid={invalid}
        aria-describedby={invalid ? `${id}-error` : undefined}
        className="h-11 px-3 md:text-base"
      />
      {invalid && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {errorText}
        </p>
      )}
    </div>
  );
}
