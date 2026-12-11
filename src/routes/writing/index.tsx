import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Rss } from "lucide-react";

import { ClosingCta, PageIntro } from "@/components/site/Layout";
import { PUBLISHED } from "@/content/writing";
import { formatPostDate } from "@/lib/format";
import { SITE, pageHead } from "@/lib/site";

const DESCRIPTION =
  "Essays on engineering leadership, teams and the work of helping organizations find a better way forward.";

export const Route = createFileRoute("/writing/")({
  head: () => pageHead("/writing", "Writing | Samuel Massari", DESCRIPTION),
  component: WritingIndex,
});

function WritingIndex() {
  return (
    <>
      <PageIntro title="Writing">
        <p>
          I write about engineering leadership, the teams I've worked with and the ideas I keep
          returning to. Some of it is practical, some of it is thinking out loud.
        </p>
        <p className="mt-5">
          <a
            href={SITE.rss}
            className="link-underline inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-foreground"
          >
            <Rss className="h-4 w-4" aria-hidden />
            Subscribe via RSS
          </a>
        </p>
      </PageIntro>

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        {PUBLISHED.length === 0 ? (
          <p className="prose-body max-w-xl">
            The first piece is being written. In the meantime, the About and Consulting pages say
            where this is all coming from.
          </p>
        ) : (
          <ol>
            {PUBLISHED.map((post) => (
              <li key={post.slug} className="border-t">
                <Link
                  to="/writing/$slug"
                  params={{ slug: post.slug }}
                  className="group grid gap-6 py-10 md:grid-cols-12 md:gap-10 md:py-12"
                >
                  <div className="md:col-span-8">
                    <time dateTime={post.date} className="text-sm text-muted-foreground">
                      {formatPostDate(post.date)}
                    </time>
                    <h2 className="mt-2 text-3xl transition-colors group-hover:text-primary md:text-4xl">
                      {post.title}
                    </h2>
                    <p className="prose-body mt-3 max-w-2xl">{post.description}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                      Read
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden
                      />
                    </span>
                  </div>
                  {post.image && (
                    <div className="md:col-span-4 md:col-start-9">
                      <img
                        src={post.image}
                        alt=""
                        loading="lazy"
                        className="aspect-[4/3] w-full rounded-sm object-cover"
                      />
                    </div>
                  )}
                </Link>
              </li>
            ))}
          </ol>
        )}
      </section>

      <ClosingCta
        center
        title="Something here worth talking about? I'd like to hear your side of it."
      />
    </>
  );
}
