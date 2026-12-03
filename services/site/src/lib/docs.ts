// Where the docs live: this app serves them under /docs (src/docs).
export const docsBase = "/docs"

/** A site-relative link into the docs, for example `docsUrl("/models/")`. */
export function docsUrl(path = "") {
  return `${docsBase}${path}`
}
