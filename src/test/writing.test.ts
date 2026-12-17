import { describe, expect, it } from "vitest";

import { POSTS, PUBLISHED, buildPosts, mirrorLabel } from "@/content/writing";
import { parseMarkdown } from "@/lib/frontmatter";

const POST = (overrides: Record<string, string> = {}) => {
  const fields = {
    title: "A title",
    date: "2026-01-02",
    description: "A description",
    ...overrides,
  };
  const frontmatter = Object.entries(fields)
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n");
  return `---\n${frontmatter}\n---\n\nBody text.\n`;
};

describe("frontmatter", () => {
  it("reads flat key/value fields and leaves the body alone", () => {
    const { data, body } = parseMarkdown(POST({ draft: "true" }));

    expect(data).toEqual({
      title: "A title",
      date: "2026-01-02",
      description: "A description",
      draft: "true",
    });
    expect(body).toBe("Body text.");
  });

  it("keeps colons inside a value", () => {
    const { data } = parseMarkdown(POST({ description: "A: colon in the middle" }));

    expect(data["description"]).toBe("A: colon in the middle");
  });

  it("unquotes values and skips comment lines", () => {
    const { data } = parseMarkdown(
      '---\ntitle: "Quoted: title"\n# a note to self\nimage: /images/a.jpg\n---\nBody.\n',
    );

    expect(data["title"]).toBe("Quoted: title");
    expect(data["image"]).toBe("/images/a.jpg");
  });

  it("treats a file without frontmatter as all body", () => {
    const { data, body } = parseMarkdown("# Just markdown\n\nHello.");

    expect(data).toEqual({});
    expect(body).toBe("# Just markdown\n\nHello.");
  });

  it("refuses an unclosed frontmatter block instead of silently dropping it", () => {
    expect(() => parseMarkdown("---\ntitle: A\n\nBody.")).toThrow(/never closed/);
  });
});

describe("posts", () => {
  it("takes the slug from the file name and renders the body to HTML", () => {
    const [post] = buildPosts({ "./clarity.md": `${POST()}\n## A heading\n` });

    expect(post?.slug).toBe("clarity");
    expect(post?.html).toContain("<h2>A heading</h2>");
  });

  it("sorts newest first", () => {
    const posts = buildPosts({
      "./older.md": POST({ date: "2025-03-01" }),
      "./newer.md": POST({ date: "2026-02-01" }),
      "./newest.md": POST({ date: "2026-11-30" }),
    });

    expect(posts.map((post) => post.slug)).toEqual(["newest", "newer", "older"]);
  });

  it("splits mirrors on commas", () => {
    const [post] = buildPosts({
      "./a.md": POST({ mirrors: "https://medium.com/@a/x, https://a.substack.com/p/x" }),
    });

    expect(post?.mirrors).toHaveLength(2);
    expect(post?.mirrors[1]).toBe("https://a.substack.com/p/x");
  });

  it("carries the hero image and its alt text", () => {
    const [post] = buildPosts({
      "./a.md": POST({ image: "/images/writing/a/hero.jpg", image_alt: "A hurdle on a track" }),
    });

    expect(post?.image).toBe("/images/writing/a/hero.jpg");
    expect(post?.imageAlt).toBe("A hurdle on a track");
  });

  it("fails the build when a required field is missing", () => {
    expect(() => buildPosts({ "./broken.md": "---\ntitle: A\n---\nBody.\n" })).toThrow(
      /missing "date"/,
    );
  });

  it("fails the build on a date it cannot sort", () => {
    expect(() => buildPosts({ "./broken.md": POST({ date: "1st January" }) })).toThrow(
      /YYYY-MM-DD/,
    );
  });

  it("never publishes a draft", () => {
    for (const post of POSTS.filter((candidate) => candidate.draft)) {
      expect(PUBLISHED).not.toContain(post);
    }
  });
});

describe("mirror labels", () => {
  it("names the platforms the site cross-posts to", () => {
    expect(mirrorLabel("https://medium.com/@samuel/post")).toBe("Medium");
    expect(mirrorLabel("https://www.linkedin.com/posts/samuel")).toBe("LinkedIn");
    expect(mirrorLabel("https://samuel.substack.com/p/post")).toBe("Substack");
  });

  it("falls back to the host, and to the string itself when it is not a URL", () => {
    expect(mirrorLabel("https://example.com/post")).toBe("example.com");
    expect(mirrorLabel("not a url")).toBe("not a url");
  });
});
