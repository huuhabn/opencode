import type { Component } from "solid-js"
import { docsSets, type DocsSet } from "./config"
import type { Frontmatter } from "./frontmatter"
import { docsSlug, type DocsLocale } from "./lib/navigation"
import type { DocsHeading } from "./rehype-headings"

/** A compiled content page (vite.ts): its content component, frontmatter, headings and Markdown twin. */
export type DocsModule = {
  default: Component<{ components?: Record<string, Component<any>> }>
  frontmatter: Frontmatter
  headings: DocsHeading[]
  markdown: string
}

// Loaded on demand: the Worker serves the prerendered pages, so it never evaluates these at start-up.
// The glob is literal, so the set's folder (config.ts `content`) is spelled out here.
const modules = {
  latest: import.meta.glob<DocsModule>("./**/*.mdx", { base: "./content" }),
} satisfies Record<DocsSet["id"], unknown>

/** Every content page's loader, by set and slug (`index`, `config`, `cli`, `build/plugins`, …). */
export const docsContent = new Map(
  docsSets.map((set) => [
    set.id,
    new Map(Object.entries(modules[set.id]).map(([file, load]) => [docsSlug(file.slice(2)), load])),
  ]),
)

/** Every content page's source file from the repository root, by set and slug, for its "Edit this page" link. */
export const docsFiles = new Map(
  docsSets.map((set) => [
    set.id,
    new Map(Object.keys(modules[set.id]).map((file) => [docsSlug(file.slice(2)), `${set.content}/${file.slice(2)}`])),
  ]),
)

// Vietnamese bodies live beside content/, not inside it, so they are not extra pages.
const localeFiles = import.meta.glob<DocsModule>("./locales/vi/**/*.mdx")
const localeRoot = "services/site/src/docs/locales/vi"

/** A Vietnamese page's loader, by the English content slug, when that page has a translation. */
export const docsLocaleContent = new Map(
  Object.entries(localeFiles).map(([file, load]) => [docsSlug(file.replace(/^\.\/locales\/vi\//, "")), load]),
)

/** The page module for a locale. A Vietnamese page without its own file uses the English one. */
export function docsPageLoader(set: DocsSet["id"], slug: string, locale: DocsLocale) {
  if (locale === "vi") {
    const localized = docsLocaleContent.get(slug)
    if (localized) return localized
  }
  return docsContent.get(set)?.get(slug)
}

/** The source file the "Edit this page" link opens. */
export function docsSource(set: DocsSet, slug: string, locale: DocsLocale) {
  if (locale === "vi" && docsLocaleContent.has(slug)) {
    const file = slug === "index" ? "index.mdx" : `${slug}.mdx`
    return `${localeRoot}/${file}`
  }
  return docsFiles.get(set.id)?.get(slug)
}
