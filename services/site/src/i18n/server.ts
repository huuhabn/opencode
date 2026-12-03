// Every language for the server, which renders any of them on any request; the browser loads only what
// the page shows (i18n/index.ts). Imported by entry-server.tsx and middleware.ts, never by client code.
import { register } from "~/i18n"
import { payload } from "~/i18n/tables"
import { dict as en } from "~/i18n/en"
import { dict as ar } from "~/i18n/ar"
import { dict as vi } from "~/i18n/vi"
import { content as arContent } from "~/i18n/content/ar"
import { content as viContent } from "~/i18n/content/vi"

register("en", { dict: en, content: {}, same: [] }, true)
const languages = {
  ar: [ar, arContent],
  vi: [vi, viContent],
} as const
for (const [locale, [dict, content]] of Object.entries(languages))
  register(locale as keyof typeof languages, payload(dict, content), true)
