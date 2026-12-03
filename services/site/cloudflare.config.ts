import { bindings, defineConfig, triggers } from "cf/config"
import { docsSets } from "./src/docs/config"

// The opencode.ai website (SolidStart). `--mode dev` deploys vexaltrix-site-dev on dev.vexaltrix.com;
// any other mode deploys opencode-site-production on opencode.ai. It is the catch-all: more specific
// routes on the zone (Console, inference, changelog, update, files, stats, …) keep beating it. It
// also serves the docs at /docs (src/docs). Old /v1/docs addresses redirect there.
//
// Production takes no routes until the go-live flips this switch (the `production` branch is shared
// with every other service, so an unrelated push must not take the domain).
const productionOwnsRoot = true

export default defineConfig(({ mode }) => {
  const dev = mode === "dev"
  const host = dev ? "dev.vexaltrix.com" : "opencode.ai"
  const zone = dev ? "vexaltrix.com" : "opencode.ai"
  return {
    // Anomaly
    accountId: dev ? "f6185a1b1093fd2a719fc3af7d5519a5" : "15d29c8639fd3733b1b5486a2acfd968",
    worker: {
      name: dev ? "vexaltrix-site-dev" : "opencode-site-production",
      compatibilityDate: "2026-07-25",
      // The Nitro server is built with node compatibility (vite.config.ts).
      compatibilityFlags: ["nodejs_compat"],
      assets: {
        htmlHandling: "drop-trailing-slash",
        // Docs pages answer with HTML or Markdown from one URL, and /v1/docs redirects to /docs, so
        // the Worker picks the asset (src/docs/middleware.ts). The docs' own files (search,
        // stylesheets, images, llms.txt, …) are plain assets.
        runWorkerFirst: [
          ...docsSets.flatMap((set) => [
            set.base.slice(0, -1),
            `${set.base}*`,
            ...set.files.map((file) => `!${set.base}${file}${file.includes(".") ? "" : "/*"}`),
          ]),
          "/v1/docs",
          "/v1/docs/*",
        ],
      },
      env: {
        ASSETS: bindings.assets(),
        STAGE: bindings.text(dev ? "dev" : "production"),
      },
      triggers:
        dev || productionOwnsRoot
          ? [
              triggers.fetch({ pattern: host, zone }),
              triggers.fetch({ pattern: `${host}/*`, zone }),
            ]
          : [],
      // The bare host is a custom domain (it also supplies the DNS record), and cf detaches any domain
      // not listed here. docs.<host> is the old docs host: the Worker sends its URLs to the same path
      // under /docs.
      domains: [host, `docs.${host}`],
      workersDev: false,
      previewUrls: false,
      // Workers Logs: requests, errors and console output, searchable in the Cloudflare dashboard.
      observability: { enabled: true },
    },
  }
})
