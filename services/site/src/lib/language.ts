export const LOCALES = ["en", "ar", "vi"] as const

export type Locale = (typeof LOCALES)[number]

export const LOCALE_COOKIE = "oc_locale" as const
export const LOCALE_HEADER = "x-opencode-locale" as const

function fix(pathname: string) {
  if (pathname.startsWith("/")) return pathname
  return `/${pathname}`
}

const LABEL = {
  en: "English",
  ar: "العربية",
  vi: "Tiếng Việt",
} satisfies Record<Locale, string>

// The language's name in English, shown beside its own name for readers who can't read the page.
const ENGLISH = {
  en: "English",
  ar: "Arabic",
  vi: "Vietnamese",
} satisfies Record<Locale, string>

const TAG = {
  en: "en",
  ar: "ar",
  vi: "vi",
} satisfies Record<Locale, string>

export function parseLocale(value: unknown): Locale | null {
  if (typeof value !== "string") return null
  if ((LOCALES as readonly string[]).includes(value)) return value as Locale
  return null
}

export function fromPathname(pathname: string) {
  return parseLocale(fix(pathname).split("/")[1])
}

export function strip(pathname: string) {
  const locale = fromPathname(pathname)
  if (!locale) return fix(pathname)

  const next = fix(pathname).slice(locale.length + 1)
  if (!next) return "/"
  if (next.startsWith("/")) return next
  return `/${next}`
}

/**
 * True for an address that takes a locale prefix. The docs (their own languages, at /docs and
 * /docs/vi), other apps on the domain (the Console, the old dashboard) and the English-only pages
 * (the changelog and the font) have one address in every site language: route() leaves them
 * unprefixed, and their prefixed addresses redirect there (middleware.ts).
 */
export function localized(pathname: string) {
  return !/^\/(v1|v2|docs|console|auth|workspace|changelog|font)(?=$|[/.?#])/.test(strip(pathname))
}

export function route(locale: Locale, pathname: string) {
  const next = strip(pathname)
  if (locale === "en" || !localized(next)) return next
  if (next === "/") return `/${locale}`
  return `/${locale}${next}`
}

export function label(locale: Locale) {
  return LABEL[locale]
}

export function english(locale: Locale) {
  return ENGLISH[locale]
}

/**
 * A language's name in the page's language, shown beside its own name ("العربية" beside "Arabic" on
 * /ar). English pages keep the names in ENGLISH.
 */
export function displayName(locale: Locale, page: Locale) {
  if (page === "en") return ENGLISH[locale]
  return new Intl.DisplayNames([TAG[page]], { type: "language" }).of(TAG[locale]) ?? ENGLISH[locale]
}

export function tag(locale: Locale) {
  return TAG[locale]
}

export function dir(locale: Locale) {
  if (locale === "ar") return "rtl"
  return "ltr"
}

function match(input: string): Locale | null {
  const value = input.trim().toLowerCase()
  if (!value) return null

  if (value.startsWith("ar")) return "ar"
  if (value.startsWith("vi")) return "vi"
  if (value.startsWith("en")) return "en"
  return null
}

export function detectFromLanguages(languages: readonly string[]) {
  for (const language of languages) {
    const locale = match(language)
    if (locale) return locale
  }
  return "en" satisfies Locale
}

export function detectFromAcceptLanguage(header: string | null) {
  if (!header) return "en" satisfies Locale

  const items = header
    .split(",")
    .map((raw) => raw.trim())
    .filter(Boolean)
    .map((raw) => {
      const parts = raw.split(";").map((x) => x.trim())
      const lang = parts[0] ?? ""
      const q = parts
        .slice(1)
        .find((x) => x.startsWith("q="))
        ?.slice(2)
      return {
        lang,
        q: q ? Number.parseFloat(q) : 1,
      }
    })
    .sort((a, b) => b.q - a.q)

  for (const item of items) {
    if (!item.lang || item.lang === "*") continue
    const locale = match(item.lang)
    if (locale) return locale
  }

  return "en" satisfies Locale
}

export function localeFromCookieHeader(header: string | null) {
  if (!header) return null

  const raw = header
    .split(";")
    .map((x) => x.trim())
    .find((x) => x.startsWith(`${LOCALE_COOKIE}=`))
    ?.slice(`${LOCALE_COOKIE}=`.length)

  if (!raw) return null
  return parseLocale(decodeURIComponent(raw))
}

export function localeFromRequest(request: Request) {
  const fromHeader = parseLocale(request.headers.get(LOCALE_HEADER))
  if (fromHeader) return fromHeader

  const fromPath = fromPathname(new URL(request.url).pathname)
  if (fromPath) return fromPath

  return (
    localeFromCookieHeader(request.headers.get("cookie")) ??
    detectFromAcceptLanguage(request.headers.get("accept-language"))
  )
}

export function pageLocale(request: Request) {
  const pathname = new URL(request.url).pathname
  return (
    parseLocale(request.headers.get(LOCALE_HEADER)) ??
    fromPathname(pathname) ??
    ("en" satisfies Locale)
  )
}

export function cookie(locale: Locale) {
  return `${LOCALE_COOKIE}=${encodeURIComponent(locale)}; Path=/; Max-Age=31536000; SameSite=Lax`
}

export function clearCookie() {
  return `${LOCALE_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`
}
