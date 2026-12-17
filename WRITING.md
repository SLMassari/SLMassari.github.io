# Writing

How a post gets from a markdown file to samuelmassari.com.

## Post in one minute

1. Open the repository in a browser: press `.` on the GitHub repo page for the
   full editor, or use the "Add file" button.
2. Copy `src/content/writing/_template.md` to `src/content/writing/your-slug.md`.
3. Fill in the frontmatter and write the piece (format below).
4. Set `draft: false`, or delete the `draft` line.
5. Commit to `master`.

_Analytics are automatic: every post records pageviews and read depth the
moment it's live — nothing to set up per post._

The GitHub Action builds and publishes the site. A minute or two later the post
is live at `https://samuelmassari.com/writing/your-slug` and in the feed.

If you have the repo locally, `bun run dev` shows it before you push, and
`bun run build` catches a broken post before CI does.

## The file name is the address

`src/content/writing/clarity.md` → `/writing/clarity`. Lowercase, words joined by
hyphens, no spaces or capitals. Renaming the file after publishing breaks the
old link, so pick the name before you share it.

## Frontmatter

Between two `---` lines at the top of the file, one `key: value` per line.

| Field         | Required | Notes                                                                                                                         |
| ------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `title`       | yes      | The page title and the list row. No year, no trailing full stop.                                                              |
| `date`        | yes      | `YYYY-MM-DD`. Sorts the list and the feed; the published date shown.                                                          |
| `description` | yes      | One sentence for someone deciding whether to click. Used as the list row text, the search description and the feed summary.   |
| `image`       | no       | Hero image and social preview, e.g. `/images/writing/clarity/offsite.jpg`. Without one, the site photo is the social preview. |
| `image_alt`   | no       | What the hero image shows, for screen readers and social previews. Falls back to the title.                                   |
| `draft`       | no       | `true` keeps the post out of the site, the feed and the sitemap.                                                              |
| `mirrors`     | no       | Copies published elsewhere, comma separated URLs. Renders "Also published on Medium and Substack".                            |

A value containing a colon needs quotes: `description: "Trust: why it is the
hard part"`. Lines starting with `#` are notes to yourself and are ignored.

## Formatting

Markdown, a deliberately small set. Everything below is already styled; nothing
needs HTML.

```md
An opening paragraph, no heading.

## A section heading

**Bold**, _italics_, [a link](https://example.com), and lists:

- a bullet
- another

1. or numbered
2. like this

> A blockquote becomes a serif pull quote.

---

Inline `code`, and a block:
```

const example = true;

```

```

Notes:

- Use `##` for section headings. The page's own title is the `title` field, so
  never start the body with a heading that repeats it.
- One blank line between blocks. Without it, markdown joins lines into one
  paragraph.
- No tables, footnotes or syntax highlighting. If a post needs one, say so and
  the styling gets added once, for every post.

## Images

Put files in `public/images/writing/<slug>/` and reference them from the site
root:

```md
![What is in the photo, for someone who cannot see it](/images/writing/clarity/whiteboard.jpg)
_A caption in italics on the next line._
```

- The path always starts with `/images/…` and matches the folders exactly.
  Upper case and spaces in file names will break on the server.
- **Alt text is not optional** — it is what a screen reader announces.
- An italic line directly below an image becomes its caption.
- **Resize before uploading.** GitHub's upload does not shrink anything, and a
  phone photo is 3–5 MB. Aim for about 1600px wide and under ~400 KB: macOS
  Preview → Tools → Adjust Size, or any image editor.
- Upload images on GitHub by opening the folder and using "Add file → Upload
  files", or by dragging them into the folder view. They land in the same commit
  as the post.
- The `image:` frontmatter field is the one big picture at the top of the post
  and the preview when the link is shared. Leave it out if the piece has no
  obvious picture. Pair it with `image_alt:` describing what is in it — that is
  also what screen readers and social previews announce.

## After it is live: sharing

1. Share the `samuelmassari.com/writing/your-slug` link first. The site is the
   original; other copies are mirrors.
2. Paste the piece into Medium, Substack or LinkedIn, and open the copy with
   _"Originally published at samuelmassari.com/writing/your-slug."_ Use
   `https://samuelmassari.com/writing/your-slug?utm_source=medium&utm_medium=mirror`
   when you paste it (swap the source for the platform) — this is how arrivals
   get attributed.
3. Where the platform allows it, set that URL as the canonical link for the copy.
4. Add the mirror URLs to the post's frontmatter so the page says where else it
   appears:

   ```yaml
   mirrors: https://medium.com/@samuel/your-post, https://samuel.substack.com/p/your-post
   ```

Editing the file after publishing is fine: commit, and the site updates.

## Drafts

`draft: true` means the post is not built, not listed, not in the feed and not in
the sitemap. Nothing links to it, so it is invisible to readers and to search
engines. Publish by changing it to `false` or removing the line.

## If the build fails

The build refuses a post it cannot publish rather than shipping a blank page. The
message names the file:

| Message                                | Fix                                                                           |
| -------------------------------------- | ----------------------------------------------------------------------------- |
| `frontmatter is missing "date"`        | Add the missing field.                                                        |
| `"date" must be written as YYYY-MM-DD` | `2026-12-18`, not `18 December 2026`.                                         |
| `Post "x" was not prerendered`         | The post was not linked from `/writing` — check that it is not still a draft. |

Look at the failed run in the repository's Actions tab for the exact file and
line.
