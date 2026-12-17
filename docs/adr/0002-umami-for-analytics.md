# Umami for web analytics

The site is fully static — prerendered HTML on GitHub Pages, no server
runtime — so analytics had to be a client-side script. We chose Umami
Cloud's free Hobby tier: cookieless (no consent banner, no personal data)
and its custom events carry metadata, which per-post read depth and
contact clicks require. GA4 was rejected because much of the engineering
audience blocks it and it demands a consent banner; GoatCounter and
Cloudflare Web Analytics were rejected because events carry no data, making
"how much of post X was read" unanswerable.

Consequences: event history does not migrate if we ever switch tools; the
free tier retains 6 months; the website ID is public by design and lives in
`src/lib/site.ts`, not in secrets.
