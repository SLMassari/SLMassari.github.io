/**
 * The writing section's content model.
 *
 * A post is one markdown file in this folder. Everything the site needs about it
 * — the list row, the page head, the feed entry — is derived here at build time,
 * so publishing a post means adding a file and committing it. See `WRITING.md`
 * at the repository root for the authoring guide.
 */

import { marked } from "marked";

import { parseMarkdown } from "@/lib/frontmatter";

export type Post = {
  /** Taken from the file name: `clarity.md` is served at `/writing/clarity`. */
  slug: string;
  title: string;
  /** `YYYY-MM-DD`; ISO order is what the list and the feed sort on. */
  date: string;
  description: string;
  /** Optional hero image, also used as the social preview. */
  image?: string | undefined;
  /** What the hero image shows, for screen readers and social previews. */
  imageAlt?: string | undefined;
  /** Draft posts are left out of the list, the feed, the sitemap and the build. */
  draft: boolean;
  /** Copies published elsewhere, in URL form. */
  mirrors: string[];
  body: string;
  html: string;
};

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Turns raw markdown sources keyed by file path into posts, newest first.
 * Throws on a malformed post so a broken file fails the build instead of
 * publishing a page with an empty title.
 */
export function buildPosts(sources: Record<string, string>): Post[] {
  const posts = Object.entries(sources).map(([file, raw]) => toPost(file, raw));
  return posts.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

function toPost(file: string, raw: string): Post {
  const slug = file.split("/").pop()?.replace(/\.md$/, "") ?? file;
  const { data, body } = parseMarkdown(raw);

  const title = requiredField(data, "title", file);
  const date = requiredField(data, "date", file);
  const description = requiredField(data, "description", file);
  const image = data["image"];
  const imageAlt = data["image_alt"];
  const mirrors = data["mirrors"];

  if (!ISO_DATE.test(date)) {
    throw new Error(`${file}: "date" must be written as YYYY-MM-DD, got "${date}".`);
  }

  return {
    slug,
    title,
    date,
    description,
    image: image || undefined,
    imageAlt: imageAlt || undefined,
    draft: data["draft"] === "true",
    mirrors: mirrors
      ? mirrors
          .split(",")
          .map((mirror) => mirror.trim())
          .filter(Boolean)
      : [],
    body,
    html: marked.parse(body, { async: false, gfm: true }),
  };
}

function requiredField(
  data: Record<string, string | undefined>,
  key: string,
  file: string,
): string {
  const value = data[key];
  if (!value) throw new Error(`${file}: frontmatter is missing "${key}".`);
  return value;
}

// Raw markdown is inlined into the bundle at build time: no filesystem access,
// so the same module works while prerendering and in the browser.
const SOURCES = import.meta.glob("./*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

/** Every post, drafts included — for tooling and tests. */
export const POSTS = buildPosts(SOURCES);

/** What the site publishes, newest first. */
export const PUBLISHED = POSTS.filter((post) => !post.draft);

export function getPublishedPost(slug: string): Post | undefined {
  return PUBLISHED.find((post) => post.slug === slug);
}

/** A readable name for a mirror, used by the "also published on" line. */
export function mirrorLabel(url: string): string {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    if (host === "medium.com") return "Medium";
    if (host === "linkedin.com") return "LinkedIn";
    if (host.endsWith("substack.com")) return "Substack";
    if (host === "dev.to") return "DEV";
    return host;
  } catch {
    return url;
  }
}
