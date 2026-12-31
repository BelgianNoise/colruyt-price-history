"use client";

import { PlusIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { DeleteScheduleButton } from "@/components/admin/store/delete-schedule-button";
import { ScheduleForm } from "@/components/admin/store/schedule-form";
import { Button } from "@/components/shadcn/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/shadcn/card";
import { createSchedule, updateSchedule } from "@/lib/admin/schedule-actions";
import type { Schedule } from "@/lib/admin/schedules";

export function SchedulesCard({
  storeId,
  schedules,
}: {
  storeId: string;
  schedules: Schedule[];
}) {
  const t = useTranslations("admin.store");
  const [isAdding, setIsAdding] = useState(false);
  return (
    <Card className="text-base">
      <CardHeader>
        <CardTitle>
          <h2 className="text-lg font-semibold">{t("schedules")}</h2>
        </CardTitle>
        <CardAction>
          <Button
            variant="outline"
            aria-label={t("add-schedule")}
            disabled={isAdding}
            onClick={() => setIsAdding(true)}
            className="h-10 px-3.5 text-base"
          >
            <PlusIcon />
            {t("schedules")}
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="grid gap-8">
        {schedules.length === 0 && !isAdding && (
          <p className="text-muted-foreground">{t("no-schedules")}</p>
        )}
        {schedules.map((schedule) => (
          <ScheduleForm
            key={schedule.id}
            schedule={schedule}
            onSave={(values) => updateSchedule(schedule.id, values)}
            extraActions={<DeleteScheduleButton scheduleId={schedule.id} />}
          />
        ))}
        {isAdding && (
          <ScheduleForm
            onSave={async (values) => {
              await createSchedule(storeId, values);
              setIsAdding(false);
            }}
            extraActions={
              <Button
                variant="outline"
                onClick={() => setIsAdding(false)}
                className="h-11 px-3.5 text-base"
              >
                {t("cancel")}
              </Button>
            }
          />
        )}
      </CardContent>
    </Card>
  );
}
