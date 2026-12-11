import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { ClosingCta } from "@/components/site/Layout";
import { getPublishedPost, mirrorLabel } from "@/content/writing";
import { formatPostDate } from "@/lib/format";
import { SITE, pageHead } from "@/lib/site";

export const Route = createFileRoute("/writing/$slug")({
  head: ({ params }) => {
    const post = getPublishedPost(params.slug);
    if (!post) {
      return { meta: [{ title: "Writing | Samuel Massari" }] };
    }
    return pageHead(`/writing/${post.slug}`, `${post.title} | Samuel Massari`, post.description, {
      type: "article",
      image: post.image,
      publishedTime: post.date,
    });
  },
  component: PostPage,
});

function PostPage() {
  const { slug } = Route.useParams();
  const post = getPublishedPost(slug);
  if (!post) throw notFound();

  return (
    <article>
      <header className="border-b">
        <div className="mx-auto max-w-3xl px-6 pb-14 pt-16 md:pt-24">
          <Link
            to="/writing"
            className="link-underline inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Writing
          </Link>
          <h1 className="mt-8 text-4xl md:text-5xl">{post.title}</h1>
          <p className="prose-body mt-6 max-w-2xl text-lg">{post.description}</p>
          <time dateTime={post.date} className="mt-8 block text-sm text-muted-foreground">
            {formatPostDate(post.date)}
          </time>
        </div>
      </header>

      {post.image && (
        <div className="mx-auto max-w-5xl px-6 pt-12">
          <img
            src={post.image}
            alt=""
            className="mx-auto block h-auto w-auto max-w-full rounded-sm md:max-h-[32rem]"
          />
        </div>
      )}

      <div className="mx-auto max-w-3xl px-6 pb-8 pt-14">
        <div className="prose-essay" dangerouslySetInnerHTML={{ __html: post.html }} />

        {post.mirrors.length > 0 && (
          <p className="mt-16 border-t pt-6 text-sm text-muted-foreground">
            Also published on{" "}
            {post.mirrors.map((mirror, index) => (
              <span key={mirror}>
                {index > 0 && (index === post.mirrors.length - 1 ? " and " : ", ")}
                <a
                  href={mirror}
                  className="link-underline text-foreground hover:text-primary"
                  rel="noopener noreferrer"
                >
                  {mirrorLabel(mirror)}
                </a>
              </span>
            ))}
            . The version here is the original.
          </p>
        )}

        <p className="mt-12 text-sm">
          <Link to="/writing" className="link-underline text-primary hover:text-foreground">
            More writing
          </Link>
        </p>
      </div>

      <ClosingCta title="If this touched something you're working through, tell me about it.">
        <p>
          Consulting, mentorship or just a conversation —{" "}
          <a href={`mailto:${SITE.email}`} className="link-underline text-primary">
            {SITE.email}
          </a>
          .
        </p>
      </ClosingCta>
    </article>
  );
}
