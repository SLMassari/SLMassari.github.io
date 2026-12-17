<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

<!-- LOVABLE:END -->

## Project rules

- All pages are prerendered to static HTML (vite.config.ts `pages` list) so the site runs on static hosts like GitHub Pages; add every new page to that list and keep the site free of server functions.
- Posts are markdown in `src/content/writing/` and are discovered by crawling the links on `/writing`, so a new post needs no config change; `draft: true` keeps one out of the build. The authoring guide is `WRITING.md`.
- `/feed.xml` and `sitemap.xml` are generated during `bun run build` — never hand-write them.
- Images the site shows live in `public/images/` (not CDN pointers) so the GitHub Pages build is self-contained; post images go under `public/images/writing/<slug>/`.
- Shared header, footer, CTA and section helpers live in `src/components/site/Layout.tsx`; page metadata comes from `pageHead()` in `src/lib/site.ts`.
- Analytics (Umami, cookieless) is wired once in the root shell, the mailto links and the post route's `useReadDepth`; every new post inherits it automatically. Never add per-page scripts or a second snippet — the only manual publishing step is UTM-tagging mirror links (see WRITING.md).
