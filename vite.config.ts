// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

import { SITE } from "./src/lib/site";

// Every page is prerendered to static HTML at build time so the site can be
// served by any static host (e.g. GitHub Pages) with no server runtime.
//
// `/writing` is listed here; individual posts are not. The prerenderer follows
// the links on that page, so publishing a post means adding a markdown file to
// `src/content/writing/` — never editing this list. A draft is not linked from
// anywhere, so it is never crawled and never published.
export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
    pages: [
      { path: "/" },
      { path: "/about" },
      { path: "/consulting" },
      { path: "/mentorship" },
      { path: "/contact" },
      { path: "/writing" },
      // The feed is a file, not a page: `scripts/build-feed.ts` writes it after
      // the build. Declared here so the prerenderer neither requests it (which
      // would file a 404 page at /feed.xml) nor lists it in the sitemap.
      { path: SITE.rss, prerender: { enabled: false }, sitemap: { exclude: true } },
    ],
    prerender: {
      enabled: true,
      autoStaticPathsDiscovery: false,
      crawlLinks: true,
    },
    sitemap: { enabled: true, outputPath: "sitemap.xml", host: SITE.url },
  },
});
