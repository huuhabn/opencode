# Documentation feature guide

## Structure

- This folder is the docs on the site: content, components, styles, build and serving. Keep docs code here; the site's shared files only plug it in (`vite.config.ts`, `src/middleware.ts`, `script/build.ts`, `cloudflare.config.ts`).
- The docs are one set (`config.ts` `docsSets`): `/docs` (`content/`), with one renderer, stylesheet and script. English is the default. Vietnamese is the same pages under `/docs/vi`, with translated chrome and navigation. A page with a file in `locales/vi/` (the same path as in `content/`) uses that file for its title, description and body. The header switches language. Old `/v1/docs` addresses redirect to the same page here.
- Content lives in `content/` as MDX. A file's path is its URL: `content/cli/keybinds.mdx` is `/docs/cli/keybinds/`. Other repositories read some of these files by path, so don't move them without checking. Do not put translations inside `content/`.
- `lib/navigation.ts` is the source of truth for header sections and sidebar ordering.
- `frontmatter.ts` is the frontmatter schema; a page that doesn't match it fails the build.
- `config.ts` holds each set's mount path (`/docs/`) and the names of its own files beside the pages (`files`: `_build`, `assets`, `pagefind`, `llms.txt`, …), which no page may use. Build URLs from it (`docsHref`), never from the site's base. MDX reads it as `import.meta.env.BASE_URL`.
- Keep internal Markdown links docs-root-relative, for example `/config`; `remark-links.ts` adds `/docs`.
- Components used in MDX are registered in `document.tsx`. Named slots work as in Astro: `<div slot="go">` inside a component becomes that slot's content (`remark-slots.ts`, `components/Slot.tsx`).

## Rendering

- The docs use the site's shell and David's docs components (the site's `DESIGN.md`, `component/site/docs-variants.css`), and every deploy builds the same docs.
- Pages are plain HTML in the site's docs layout (`layouts/DocsLayout.tsx`: the root attributes production renders, the logo and section lockup, the section nav, the article, search and Contents, and the site's footer). They render the site's own components on the server (`component/site/`: `DocsLockup`, `CodeFrame`, `FileTree`, `HeadingLink`, `OnThisPage`, `ContentsMenu`, the phone menu, the footer's parts) with the English strings, and never hydrate. Use those components instead of copying their markup; a component the docs need to drive from `client.ts` renders its state as attributes (`hidden`, `aria-expanded`, `data-state`, `data-code`).
- A page links its stylesheet, `styles/docs.css` (the site's stylesheets, `docs-variants.css` and the docs' own base rules, built with the site's production CSS plugins), and the one browser script, `client.ts`. They never load the site's built files, and the site's pages never load the docs'.
- Everything a page loads lives under `/docs` (the stylesheet, script and fonts are built to `/docs/_build`, images are in `public/docs/assets`), so the docs never depend on the site's files and never collide with them (the site's own build files are at `/_build`). The build fails otherwise.
- Interactive pieces (the theme switch, copy buttons, heading links, tabs, the lockup's menus, the phone menus, the Contents rail, search, the status bars) are delegated listeners in `client.ts`, keyed on the attributes the components render. What the site's pages do too comes from the site's framework-free modules, so it behaves as on the site's pages: the theme switch (`component/site/theme-switch.ts`), copy feedback and heading links (`copy-feedback.ts`), the Contents rail and its phone bar (`contents-spy.ts`), the section nav's scrolling (`site-frame.ts`) and the search shortcut (`search-key.ts`). Put shell behaviour both need there, not in `client.ts`. The lockup's and section menus are the docs' own. Don't add Solid state or effects to docs components; they only run on the server. `script/build.ts` fails when `client.ts` is over 8 kB gzipped or `docs.css` over 30 kB. The logo and product menus (`@opencode/nav-menus`) load on first use (`component/site/nav-intent.ts`).
- `client.ts` also reports the page to the Console's funnel, as the site's pages do (the site's `AGENTS.md`, "Funnel"). Its config (`lib/funnel-config.ts`) is built in, since a chunk would bring Vite's preload helper into every page. Code blocks are `data-funnel-copy` regions and tabs carry `data-funnel`; search reports counts, never the query.
- The theme is the site's (`opencode-theme`, the site's pre-paint script), inline in `layouts/DocsLayout.tsx` so pages never flash. Navigation is ordinary page loads, made instant by Speculation Rules and cross-document view transitions.
- `vite.ts` compiles MDX the way Astro's MDX integration did (GitHub-flavoured Markdown, smart punctuation, Shiki with the github-light and github-dark themes, GitHub-style heading ids). `rehype-shiki.ts` puts each fenced block in the site's `CodeFrame` (a terminal for shell, `FileTree` for a `├──` tree, the file's icon for a `title="file"`), and `rehype-headings.ts` wraps h2 and h3 in `HeadingLink`.

## Build and serving

- `script/build.ts` runs after the site's `vite build` (from `script/build.ts` at the site root): it builds the docs' stylesheet and script, prerenders every page, every content page's Markdown twin (`/docs/config.md`; the intro's is `/docs/index.md`), `llms.txt` and the sitemap into `.output/public`, builds the Pagefind index, and checks every link, that nothing loads from outside `/docs` and that no page takes a reserved file name. `llms.txt` and the sitemap list opencode.ai's URLs on dev.opencode.ai too, so dev never advertises its own.
- Pull requests that touch the site run the same build on its own (`.github/workflows/check-docs.yml`): `bun run generate`, then `bun src/docs/script/build.ts --out <dir>`.
- The Worker never renders docs. `middleware.ts` serves the prerendered files: docs URLs reach it first (`runWorkerFirst` in `cloudflare.config.ts`), so a page's URL answers `Accept: text/markdown` with its twin. `vite dev` has no prerendered files, so the development server renders on request.
- A `/docs` path that isn't a page is a 404. `/docs/vi` is the same page in Vietnamese. `/v1/docs` redirects to the matching page here (`route.ts`), including the old language folders, share links and schemas. Ahead of docs.opencode.ai moving to this Worker, that host's paths go to the same path under `/docs`. The old `/v2` URLs redirect to `/docs` permanently (`src/lib/legacy.ts`).

## Writing Style

- Keep prose sections brief and focused on one idea. Prefer one to three sentences over large paragraphs.
- Interleave explanations with concrete code, configuration, command, or output examples so pages do not become walls of text.
- Put the relevant example immediately after the text that introduces it, following `content/build/plugins/cli.mdx` as the reference pattern.
- Every subsection that explains syntax, fields, or an API concept must include its own minimal example. A larger example earlier on the page does not count.
- Split long explanations with meaningful headings and examples rather than accumulating caveats in one paragraph.
- Lead with the common task and working example; place edge cases and supporting details afterward.
- Do not stack several prose paragraphs without a visual break. After introducing a concept, use an example, list, table, or task-oriented subheading before covering the next concern.
- Use bullets or tables for independent rules, options, and constraints. Do not hide reference material in narrative paragraphs.
- Organize workflow documentation in the order readers perform it, with a working example at each major step.

## Validation

- Run `bun typecheck` and `bun run build` from `services/site` after changes. The build fails on invalid frontmatter, MDX errors and broken links.
- Check desktop and mobile layouts, light and dark, when changing navigation or shared styles.
