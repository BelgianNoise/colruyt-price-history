import { z } from "zod";
import { getNextCronRun, isTimeZone } from "@/lib/admin/cron";
import { TIME_ZONE } from "@/lib/site";

export const scheduleSchema = z.object({
  cron: z
    .string()
    .trim()
    .refine((cron) => getNextCronRun(cron, TIME_ZONE) !== null),
  timeZone: z.string().trim().refine(isTimeZone),
  enabled: z.boolean(),
});

export type ScheduleValues = z.infer<typeof scheduleSchema>;
