import type { Locale } from "~/lib/language"
import type { Payload, Table } from "~/i18n"
import type { ContentOverlay } from "~/i18n/content/source"
import { dict as en } from "./en"

// Where the browser loads each language's strings from (i18n/index.ts). This is the development
// version, in which every slice is the whole language, read from its source files. A production
// client build replaces this module with the split files (script/i18n-plugin.ts).
export const tables: Record<Locale, () => Promise<Table>> = {
  en: () => whole(async () => ({ dict: en, content: {}, same: [] })),
  ar: () => language(import("./ar"), import("./content/ar")),
  vi: () => language(import("./vi"), import("./content/vi")),
}

/** A language's payload from its two source files: the dictionary over the English, and its page copy. */
export function payload(dict: Partial<Record<keyof typeof en, string>>, content: ContentOverlay): Payload {
  const keys = Object.keys(en) as (keyof typeof en)[]
  return {
    dict: { ...en, ...dict },
    content: content as Record<string, unknown>,
    same: keys.filter((key) => (dict[key] ?? en[key]) === en[key]),
  }
}

function language(dict: Promise<{ dict: Partial<Record<keyof typeof en, string>> }>, content: Promise<{ content: ContentOverlay }>) {
  return whole(() => Promise.all([dict, content]).then(([file, copy]) => payload(file.dict, copy.content)))
}

function whole(load: () => Promise<Payload>): Promise<Table> {
  return Promise.resolve({ all: () => load().then((value) => ({ default: value })) })
}
