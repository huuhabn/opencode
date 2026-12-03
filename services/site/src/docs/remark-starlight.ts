import type { Parent, Root, RootContent } from "mdast"
import type { MdxJsxAttribute, MdxJsxFlowElement } from "mdast-util-mdx-jsx"
import { visit } from "unist-util-visit"

// The V1 docs' Starlight syntax (vite.ts), as the site's docs components (document.tsx): asides
// (`:::tip[Title]`, remark-directive) as Callout, Tabs as Tabs (code tabs, or panels of prose), Steps
// as the steps list, and no Starlight import. Other directives, such as `:name` in a sentence,
// stay text, as Starlight left them.

type Esm = { data?: { estree?: { body: { type: string; source?: { value: unknown } }[] } } }
type Directive = Parent & {
  type: "containerDirective" | "leafDirective" | "textDirective"
  name: string
  attributes?: Record<string, string | null | undefined> | null
}

export default function remarkStarlight() {
  return (tree: Root) => {
    let tabs = 0
    visit(tree, (node, index, parent) => {
      if (!parent || index === undefined) return
      const type = node.type as string
      if (type === "mdxjsEsm") return esm(node as Esm, index, parent)
      if (type === "containerDirective") return aside(node as unknown as Directive)
      if (type === "leafDirective" || type === "textDirective")
        return restore(node as unknown as Directive, index, parent)
      if (node.type !== "mdxJsxFlowElement") return
      if (node.name === "Steps") {
        // The list in it becomes the steps list (docs-variants.css steps-2).
        for (const child of node.children)
          if (child.type === "list") child.data = { ...child.data, hProperties: { dataComponent: "steps" } }
        parent.children.splice(index, 1, ...(node.children as RootContent[]))
        return index
      }
      if (node.name === "Tabs") tabbed(node, `tabs-${++tabs}`)
    })
  }
}

// `import { Tabs } from "@astrojs/starlight/components"` goes; the rest of the block stays.
function esm(node: Esm, index: number, parent: Parent) {
  const estree = node.data?.estree
  if (!estree) return
  estree.body = estree.body.filter(
    (statement) =>
      statement.type !== "ImportDeclaration" || statement.source?.value !== "@astrojs/starlight/components",
  )
  if (estree.body.length) return
  parent.children.splice(index, 1)
  return index
}

// An aside as the site's callout, titled as written or else in the page's language (Callout.tsx).
// Spanish pages also wrote :::consejo and :::nota.
function aside(node: Directive) {
  const label = (node.children[0]?.data as { directiveLabel?: boolean } | undefined)?.directiveLabel
    ? node.children.shift()
    : undefined
  const type = ({ tip: "tip", consejo: "tip", caution: "caution", danger: "danger" } as const)[node.name] ?? "note"
  const title = label && text(label)
  Object.assign(node, {
    type: "mdxJsxFlowElement",
    name: "Callout",
    attributes: [attribute("type", type), ...(title ? [attribute("title", title)] : [])],
  })
}

// Any other directive back to the text it was written as.
function restore(node: Directive, index: number, parent: Parent) {
  const attributes = Object.entries(node.attributes ?? {}).map(([key, value]) => (value ? `${key}="${value}"` : key))
  const nodes = [
    { type: "text", value: `${node.type === "leafDirective" ? "::" : ":"}${node.name}` },
    ...(node.children.length ? [{ type: "text", value: "[" }, ...node.children, { type: "text", value: "]" }] : []),
    ...(attributes.length ? [{ type: "text", value: `{${attributes.join(" ")}}` }] : []),
  ] as RootContent[]
  parent.children.splice(
    index,
    1,
    ...(node.type === "leafDirective" ? [{ type: "paragraph", children: nodes } as RootContent] : nodes),
  )
  return index
}

// Tabs as components/Tabs.tsx: each tab's label, and its code when it is one code block, with a
// panel per tab (`<Slot name="0">`).
function tabbed(node: MdxJsxFlowElement, id: string) {
  const items = node.children.filter((child): child is MdxJsxFlowElement => child.type === "mdxJsxFlowElement")
  const tabs = items.map((item) => ({
    label: String(item.attributes.find((a) => "name" in a && a.name === "label")?.value ?? ""),
    code: item.children.length === 1 && item.children[0].type === "code" ? item.children[0].value : undefined,
  }))
  node.attributes = [attribute("id", id), attribute("tabs", JSON.stringify(tabs))]
  node.children = items.map((item, index) => ({
    ...item,
    name: "Slot",
    attributes: [attribute("name", String(index))],
  }))
}

function text(node: unknown): string {
  const value = node as { value?: string; children?: unknown[] }
  return value.value ?? (value.children ?? []).map(text).join("")
}

function attribute(name: string, value: string): MdxJsxAttribute {
  return { type: "mdxJsxAttribute", name, value }
}
