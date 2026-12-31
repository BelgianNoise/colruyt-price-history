import { getRequestConfig } from "next-intl/server";
import { LOCALE, TIME_ZONE } from "@/lib/site";
import messages from "../../messages/nl-BE.json";

declare module "next-intl" {
  interface AppConfig {
    Messages: typeof messages;
  }
}

export default getRequestConfig(async () => ({
  locale: LOCALE,
  messages,
  timeZone: TIME_ZONE,
}));
