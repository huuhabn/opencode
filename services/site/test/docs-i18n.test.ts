import { describe, expect, test } from "bun:test"
import { dict as en } from "~/i18n/en"
import { dict as vi } from "~/i18n/vi"

const translated = [
  "nav.language",
  "nav.docs",
  "docs.search.open",
  "docs.previous",
  "docs.next",
  "docs.navigation",
] as const

describe("Vietnamese docs chrome", () => {
  test("translates the header and docs strings", () => {
    for (const key of translated) expect(vi[key]).not.toBe(en[key])
  })
})
