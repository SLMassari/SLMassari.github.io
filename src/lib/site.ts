export const SITE = {
  name: "Samuel Massari",
  descriptor: "Engineering Leadership & Consulting",
  legalName: "SLM Strategies di Samuel Massari",
  url: "https://samuelmassari.com",
  email: "samuel@samuelmassari.com",
  linkedin: "https://www.linkedin.com/in/samuel-massari/",
  photo: "/images/samuel-massari-speaking.jpg",
  rss: "/feed.xml",
  analytics: {
    umamiScriptUrl: "https://cloud.umami.is/script.js",
    umamiWebsiteId: "997ed26f-2933-47b0-ba9a-273aa349f710",
    domains: "samuelmassari.com,www.samuelmassari.com",
  },
};

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/consulting", label: "Consulting" },
  { to: "/mentorship", label: "Mentorship" },
  { to: "/writing", label: "Writing" },
  { to: "/contact", label: "Contact" },
] as const;

export type PageHeadOptions = {
  /** `article` on a post, `website` everywhere else. */
  type?: "website" | "article" | undefined;
  /** Path or absolute URL for the social preview; the site photo by default. */
  image?: string | undefined;
  /** What the image shows, for screen readers and `og:image:alt`. */
  imageAlt?: string | undefined;
  /** ISO date, for `article:published_time`. */
  publishedTime?: string | undefined;
};

/** Builds per-page head metadata with canonical URLs on samuelmassari.com. */
export function pageHead(
  path: string,
  title: string,
  description: string,
  options: PageHeadOptions = {},
) {
  const url = `${SITE.url}${path === "/" ? "" : path}`;
  const imageSource = options.image ?? SITE.photo;
  const image = imageSource.startsWith("http") ? imageSource : `${SITE.url}${imageSource}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: options.type ?? "website" },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      ...(options.imageAlt ? [{ property: "og:image:alt", content: options.imageAlt }] : []),
      ...(options.publishedTime
        ? [{ property: "article:published_time", content: options.publishedTime }]
        : []),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
      ...(options.imageAlt ? [{ name: "twitter:image:alt", content: options.imageAlt }] : []),
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
