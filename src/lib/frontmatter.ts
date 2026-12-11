/**
 * A deliberately small frontmatter reader for the writing content folder.
 *
 * It understands what a post needs and nothing more: `---` fences at the top of
 * the file and flat `key: value` lines between them. Nested YAML, anchors and
 * block scalars are not supported on purpose — a post's frontmatter is a handful
 * of one-line fields, and a real YAML parser would be a dependency spent on
 * nothing. `scripts/build-feed.ts` reads the same format through this module, so
 * the site and the feed can never disagree about a post.
 */

export type Frontmatter = Record<string, string>;

export type ParsedMarkdown = {
  data: Frontmatter;
  body: string;
};

export function parseMarkdown(raw: string): ParsedMarkdown {
  const text = raw.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const lines = text.split("\n");

  if (lines[0]?.trim() !== "---") {
    return { data: {}, body: text.trim() };
  }

  const close = lines.findIndex((line, index) => index > 0 && line.trim() === "---");
  if (close === -1) {
    throw new Error('Frontmatter opened with "---" but never closed with a second "---" line.');
  }

  const data: Frontmatter = {};
  for (const line of lines.slice(1, close)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const separator = trimmed.indexOf(":");
    if (separator === -1) {
      throw new Error(`Frontmatter line is not "key: value": ${trimmed}`);
    }

    const key = trimmed.slice(0, separator).trim();
    data[key] = unquote(trimmed.slice(separator + 1).trim());
  }

  return {
    data,
    body: lines
      .slice(close + 1)
      .join("\n")
      .trim(),
  };
}

function unquote(value: string): string {
  const quote = value[0];
  if ((quote === '"' || quote === "'") && value.length > 1 && value.endsWith(quote)) {
    return value.slice(1, -1);
  }
  return value;
}
