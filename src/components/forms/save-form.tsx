import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import type { FieldValues, UseFormReturn } from "react-hook-form";

export function SaveForm<Values extends FieldValues>({
  form,
  onSave,
  className,
  children,
}: {
  form: UseFormReturn<Values>;
  onSave: (values: Values) => Promise<void>;
  className?: string;
  children: ReactNode;
}) {
  const t = useTranslations("form");
  const { isSubmitting, errors } = form.formState;
  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(async (values) => {
        try {
          await onSave(values);
        } catch {
          form.setError("root", {});
        }
      })}
    >
      <fieldset disabled={isSubmitting} className={className}>
        {children}
      </fieldset>
      {errors.root && (
        <p role="alert" className="mt-3 text-destructive">
          {t("save-error")}
        </p>
      )}
    </form>
  );
}
