import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { useForm } from "react-hook-form";
import { DetailRows } from "@/components/detail-rows";
import { SaveForm } from "@/components/forms/save-form";
import { SwitchField } from "@/components/forms/switch-field";
import { TextField } from "@/components/forms/text-field";
import { Button } from "@/components/shadcn/button";
import {
  scheduleSchema,
  type ScheduleValues,
} from "@/components/admin/store/schedule-form-schema";
import type { Schedule } from "@/lib/admin/schedules";
import { formatDateTime, formatWeekdayTime } from "@/lib/date-format";
import { TIME_ZONE } from "@/lib/site";

export function ScheduleForm({
  schedule,
  onSave,
  extraActions,
}: {
  schedule?: Schedule; // undefined: a new schedule
  onSave: (values: ScheduleValues) => Promise<void>;
  extraActions: ReactNode; // next to the button that saves
}) {
  const t = useTranslations("admin.store");
  const form = useForm({
    resolver: zodResolver(scheduleSchema),
    values: {
      cron: schedule?.cron ?? "0 10 * * *",
      timeZone: schedule?.timeZone ?? TIME_ZONE,
      enabled: schedule?.enabled ?? true,
    },
  });
  return (
    <SaveForm form={form} onSave={onSave} className="grid gap-3">
      <div className="grid grid-cols-2 gap-3">
        <TextField
          control={form.control}
          name="cron"
          label={t("cron")}
          errorText={t("invalid-cron")}
        />
        <TextField
          control={form.control}
          name="timeZone"
          label={t("time-zone")}
          errorText={t("invalid-time-zone")}
        />
      </div>
      <SwitchField control={form.control} name="enabled" label={t("enabled")} />
      {schedule && (
        <DetailRows
          rows={[
            [
              t("next-run"),
              schedule.enabled && schedule.nextRun
                ? formatWeekdayTime(schedule.nextRun)
                : t("none"),
            ],
            [
              t("last-triggered"),
              schedule.lastTriggeredAt
                ? formatDateTime(schedule.lastTriggeredAt)
                : t("none"),
            ],
            [t("created"), formatDateTime(schedule.createdAt)],
            [t("updated"), formatDateTime(schedule.updatedAt)],
          ]}
        />
      )}
      <div className="flex gap-2">
        <Button type="submit" className="h-11 px-3.5 text-base">
          {t("save")}
        </Button>
        {extraActions}
      </div>
    </SaveForm>
  );
}
