import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useRef } from "react";

import { getPublishedPost, mirrorLabel } from "@/content/writing";
import { useReadDepth } from "@/hooks/use-read-depth";
import { formatPostDate } from "@/lib/format";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/writing/$slug")({
  head: ({ params }) => {
    const post = getPublishedPost(params.slug);
    if (!post) {
      return { meta: [{ title: "Writing | Samuel Massari" }] };
    }
    return pageHead(`/writing/${post.slug}`, `${post.title} | Samuel Massari`, post.description, {
      type: "article",
      image: post.image,
      imageAlt: post.imageAlt,
      publishedTime: post.date,
    });
  },
  component: PostPage,
});

function PostPage() {
  const { slug } = Route.useParams();
  const post = getPublishedPost(slug);
  const proseRef = useRef<HTMLDivElement>(null);
  useReadDepth(post?.slug ?? slug, proseRef);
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
            alt={post.imageAlt ?? post.title}
            className="mx-auto block h-auto w-auto max-w-full rounded-sm md:max-h-[32rem]"
          />
        </div>
      )}

      <div className="mx-auto max-w-3xl px-6 pb-20 pt-14">
        <div
          ref={proseRef}
          className="prose-essay"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />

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
                  data-umami-event="mirror-click"
                  data-umami-event-url={mirror}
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
    </article>
  );
}
