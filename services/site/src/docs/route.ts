import { docsSets, latestDocs, type DocsSet } from "./config"
import { docsHref, docsLocaleSlug, docsMarkdownHref, parseDocsLocale } from "./lib/navigation"

/**
 * What a request under the docs gets, given the page slugs (`virtual:docs-pages`, the list the build
 * prerenders): one of the docs' own files, a page or its Markdown twin, or a redirect. Vietnamese
 * pages live under `/docs/vi`. `/v1/docs` is the old docs and redirects here. Undefined outside the docs.
 */
export function docsRoute(url: URL, accept: string, slugs: Record<DocsSet["id"], readonly string[]>) {
  if (url.pathname === "/v1/docs" || url.pathname.startsWith("/v1/docs/") || url.pathname === "/v1/docs.md")
    return redirectV1(url, slugs.latest)
  const set = docsSets.find((set) => `${url.pathname.replace(/\.md$/, "")}/`.startsWith(set.base))
  if (!set) return
  // Agents try a page's URL plus .md first, which for the intro is /docs.md.
  const pathname = url.pathname === `${set.base.slice(0, -1)}.md` ? `${set.base}index.md` : url.pathname
  const path = pathname.slice(set.base.length - 1)
  if (set.files.includes(path.split("/")[1] ?? "")) return { type: "file" as const, set, path }

  const file = path.endsWith(".md")
  const page = file ? path.slice(0, -3) : path
  const parsed = parseDocsLocale(page.replace(/^\/|\/$/g, "") || "index")
  const slug = parsed.slug
  const locale = parsed.locale
  const target = moved.get(slug)
  if (target) return redirect(docsHref(docsLocaleSlug(target, locale), latestDocs), 301)
  if (!slugs[set.id].includes(slug)) return { type: "missing" as const }
  const canonical = docsHref(docsLocaleSlug(slug, locale), set)
  if (!file && path.endsWith("/") && !canonical.endsWith("/")) return redirect(canonical, 307)
  // The API reference has no Markdown twin.
  const twin = slug !== "api"
  const markdown = file || (twin && (accept.includes("text/markdown") || accept.includes("text/x-markdown")))
  if (markdown && !twin) return { type: "missing" as const }
  return { type: "page" as const, set, slug, locale, markdown, twin }
}

/**
 * docs.opencode.ai (and docs.dev.opencode.ai) served the old docs from their own app, under /docs and
 * at its root: every address there is the same path under /docs here.
 */
export function docsHostRedirect(url: URL) {
  if (!url.hostname.startsWith("docs.")) return
  const path = url.pathname.replace(/^\/docs(?=\/|$)/, "") || "/"
  return `https://${url.hostname.slice("docs.".length)}${latestDocs.base.slice(0, -1)}${path}${url.search}`
}

// Pages that moved, by content slug.
const moved = new Map([
  ["console/inference", "console/api/inference"],
  ["go", "console/go"],
  ["zen", "console/models"],
  ["rules", "instructions"],
  ["sdk", "build/sdk"],
  ["server", "api"],
  ["keybinds", "cli/keybinds"],
  ["tui", "cli/tui"],
  ["web", "cli/web"],
  ["acp", "cli/acp"],
  ["modes", "agents"],
])

// Folders the old docs used for a language. They are not pages, so the path after them is the page.
const v1Locales = new Set([
  "ar",
  "bs",
  "br",
  "da",
  "de",
  "en",
  "es",
  "fr",
  "it",
  "ja",
  "ko",
  "nb",
  "nn",
  "no",
  "pl",
  "pt",
  "pt-br",
  "root",
  "ru",
  "th",
  "tr",
  "uk",
  "zh",
  "zh-cn",
  "zh-tw",
  "zht",
])

/** An old `/v1/docs` address, sent to the same page here. */
function redirectV1(url: URL, slugs: readonly string[]) {
  const pathname = url.pathname === "/v1/docs.md" ? "/v1/docs/index.md" : url.pathname
  let rest = pathname.slice("/v1/docs".length).replace(/^\//, "")
  const file = rest.endsWith(".md")
  if (file) rest = rest.slice(0, -3)
  rest = rest.replace(/\/$/, "")
  const parts = rest.split("/").filter(Boolean)
  if (parts[0] === "s" && parts.length === 2) return redirect(`https://opncd.ai/share/${parts[1]}`, 301)
  if (rest === "config.json" || rest === "tui.json") return redirect(`/${rest}`, 301)
  if (parts[0] && v1Locales.has(parts[0].toLowerCase())) parts.shift()
  const page = parts.join("/") || "index"
  const target = moved.get(page) ?? (slugs.includes(page) ? page : "index")
  const href = file ? docsMarkdownHref(target, latestDocs) : docsHref(target, latestDocs)
  return redirect(`${href}${url.search}`, 301)
}

function redirect(location: string, status: number) {
  return { type: "redirect" as const, location, status }
}
