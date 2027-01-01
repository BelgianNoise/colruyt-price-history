import { Cron } from "croner";
import cronstrue from "cronstrue";
import "cronstrue/locales/nl";

// The scraper reads crons with another library, which has no 7 for Sunday.
const CRON = /^([\d*,/-]+ ){4}[0-6*,/-]+$/;

// "0 10 * * *" becomes "Om 10:00"
export function describeCron(cron: string): string {
  return cronstrue.toString(cron, {
    locale: "nl",
    throwExceptionOnParseError: false,
  });
}

export function getNextCronRun(cron: string, timeZone: string): Date | null {
  if (!CRON.test(cron)) return null;
  try {
    return new Cron(cron, { mode: "5-part", timezone: timeZone }).nextRun();
  } catch {
    return null;
  }
}

export function isTimeZone(name: string): boolean {
  return Intl.supportedValuesOf("timeZone").includes(name);
}
