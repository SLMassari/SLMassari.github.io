/**
 * Writes the writing feed into the static build.
 *
 * Runs after `vite build` (see the `build` script in package.json) because the
 * TanStack Start prerenderer owns the client output directory: it writes the
 * HTML, this adds the feed next to it, and nothing races.
 *
 * The feed is built from the same markdown files and the same frontmatter
 * reader as the site, so a post can never appear in one and not the other.
 */

import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

import { marked } from "marked";

import { parseMarkdown } from "../src/lib/frontmatter";
import { SITE } from "../src/lib/site";

type FeedPost = {
  slug: string;
  title: string;
  date: string;
  description: string;
  html: string;
};

const CONTENT_DIR = resolve(import.meta.dir, "../src/content/writing");
const OUTPUT_CANDIDATES = ["dist/client", ".output/public"];

function readPosts(): FeedPost[] {
  const posts: FeedPost[] = [];

  for (const file of readdirSync(CONTENT_DIR).filter((name) => name.endsWith(".md"))) {
    const { data, body } = parseMarkdown(readFileSync(join(CONTENT_DIR, file), "utf8"));

    if (data.draft === "true") continue;
    if (!data.title || !data.date || !data.description) {
      throw new Error(`${file}: title, date and description are required.`);
    }

    posts.push({
      slug: file.replace(/\.md$/, ""),
      title: data.title,
      date: data.date,
      description: data.description,
      html: marked.parse(body, { async: false, gfm: true }),
    });
  }

  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

/** The prerenderer's client output: whichever candidate holds the built site. */
function findOutputDir(): string {
  for (const candidate of OUTPUT_CANDIDATES) {
    const dir = resolve(import.meta.dir, "..", candidate);
    if (existsSync(join(dir, "index.html"))) return dir;
  }
  throw new Error(`No prerendered index.html in ${OUTPUT_CANDIDATES.join(" or ")}.`);
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildFeed(posts: FeedPost[]): string {
  const url = `${SITE.url}/writing`;
  const feedUrl = `${SITE.url}${SITE.rss}`;
  const items = posts
    .map((post) => {
      const link = `${url}/${post.slug}`;
      return [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <pubDate>${new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate>`,
        `      <description>${escapeXml(post.description)}</description>`,
        `      <content:encoded><![CDATA[${post.html}]]></content:encoded>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">',
    "  <channel>",
    `    <title>${escapeXml(`${SITE.name} — Writing`)}</title>`,
    `    <link>${escapeXml(url)}</link>`,
    `    <description>${escapeXml("Essays on engineering leadership, teams and the work of helping organizations find a better way forward.")}</description>`,
    "    <language>en</language>",
    `    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>`,
    `    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />`,
    items,
    "  </channel>",
    "</rss>",
    "",
  ]
    .filter((line) => line !== "")
    .join("\n");
}

const posts = readPosts();
const outputDir = findOutputDir();

for (const post of posts) {
  const page = join(outputDir, "writing", post.slug, "index.html");
  if (!existsSync(page)) {
    throw new Error(`Post "${post.slug}" was not prerendered: ${page} is missing.`);
  }
}

const feedPath = join(outputDir, "feed.xml");
writeFileSync(feedPath, buildFeed(posts));
console.log(`Feed written: ${feedPath} (${posts.length} post${posts.length === 1 ? "" : "s"})`);
