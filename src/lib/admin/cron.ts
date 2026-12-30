import cronstrue from "cronstrue";
import "cronstrue/locales/nl";

// "0 10 * * *" becomes "Om 10:00"
export function describeCron(cron: string): string {
  return cronstrue.toString(cron, {
    locale: "nl",
    throwExceptionOnParseError: false,
  });
}
