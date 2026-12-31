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

const shortDateTimeFormat = new Intl.DateTimeFormat(LOCALE, {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: TIME_ZONE,
});

// "31 dec, 10:00"
export function formatShortDateTime(date: Date): string {
  return shortDateTimeFormat.format(date);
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

const timeFormat = new Intl.DateTimeFormat(LOCALE, {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  timeZone: TIME_ZONE,
});

// "10:06:12"
export function formatTime(date: Date): string {
  return timeFormat.format(date);
}

const shortDayFormat = new Intl.DateTimeFormat(LOCALE, {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

// "2026-12-31" becomes "31 dec"
export function formatShortDay(day: string): string {
  return shortDayFormat.format(new Date(day));
}

const monthFormat = new Intl.DateTimeFormat(LOCALE, {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

// "2026-12-01" becomes "dec 2026"
export function formatMonth(day: string): string {
  return monthFormat.format(new Date(day));
}
