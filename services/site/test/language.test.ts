import { describe, expect, test } from "bun:test"
import { LOCALE_HEADER, localized, pageLocale, route } from "../src/lib/language"

describe("language.route", () => {
  test("keeps the changelog unprefixed for every locale", () => {
    expect(route("ar", "/changelog")).toBe("/changelog")
    expect(route("vi", "/vi/changelog")).toBe("/changelog")
  })

  test("prefixes other marketing pages", () => {
    expect(route("ar", "/download")).toBe("/ar/download")
  })

  test("never prefixes the docs, the Console or the English-only pages", () => {
    for (const path of ["/docs", "/docs/agents/", "/v2", "/v1/docs/ide/", "/console/go", "/font", "/changelog.xml"]) {
      expect(route("vi", path)).toBe(path)
      expect(route("vi", `/vi${path}`)).toBe(path)
      expect(localized(path)).toBe(false)
    }
    expect(route("ar", "/docs/agents/?x=1#y")).toBe("/docs/agents/?x=1#y")
    expect(localized("/docsx")).toBe(true)
    expect(localized("/data")).toBe(true)
  })
})

describe("pageLocale", () => {
  const request = (path: string, headers: Record<string, string> = {}) =>
    new Request(`https://opencode.ai${path}`, { headers })
  const arabic = { "accept-language": "ar,en;q=0.9", cookie: "oc_locale=ar" }

  test("ignores the browser language and cookie on unprefixed pages", () => {
    expect(pageLocale(request("/", arabic))).toBe("en")
    expect(pageLocale(request("/docs/agents/", arabic))).toBe("en")
  })

  test("uses the locale in the URL", () => {
    expect(pageLocale(request("/", { [LOCALE_HEADER]: "ar" }))).toBe("ar")
    expect(pageLocale(request("/vi/desktop"))).toBe("vi")
  })

  test("leaves the English-only docs in English, even at a V1 docs language path", () => {
    expect(pageLocale(request("/docs/de/agents/"))).toBe("en")
  })
})
