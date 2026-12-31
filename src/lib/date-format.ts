import { LOCALE, TIME_ZONE } from "@/lib/site";

const dateTimeFormat = new Intl.DateTimeFormat(LOCALE, {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: TIME_ZONE,
});

// "31 dec 2026, 10:00"
export function formatDateTime(date: Date): string {
  return dateTimeFormat.format(date);
}

const weekdayTimeFormat = new Intl.DateTimeFormat(LOCALE, {
  weekday: "long",
  day: "numeric",
  month: "long",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: TIME_ZONE,
});

// "donderdag 31 december om 10:00"
export function formatWeekdayTime(date: Date): string {
  return weekdayTimeFormat.format(date);
}
