import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { ClosingCta, CtaLink } from "@/components/site/Layout";
import { pageHead, SITE } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "/",
      "Samuel Massari | Engineering Leadership & Consulting",
      "Helping engineering organizations build better ways of working. Organizational reviews, targeted improvements, leadership coaching and engineering management mentorship.",
    ),
  component: Home,
});

const OFFERINGS = [
  {
    title: "Engineering Organizational Reviews",
    body: "A fresh perspective on how your engineering organization operates. I'll work with your people to understand the underlying challenges and build a roadmap the organization can actually act on.",
    to: "/consulting" as const,
  },
  {
    title: "Targeted Improvements",
    body: "You know what needs fixing, you just need help getting it over the line. I work with teams and leaders to address a specific challenge and put the improvement into practice.",
    to: "/consulting" as const,
  },
  {
    title: "Leadership Consulting & Coaching",
    body: "Being responsible for an engineering organization comes with challenges that aren't always easy to navigate alone. I work with engineering leaders as a sounding board, helping them diagnose problems, make better decisions and act with more confidence.",
    to: "/consulting" as const,
  },
  {
    title: "Engineering Management Mentorship",
    body: "Making the transition from engineer to manager is a significant change. I mentor engineers moving into management and newer Engineering Managers as they develop their own approach to leadership.",
    to: "/mentorship" as const,
  },
];

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative border-b">
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="text-5xl md:text-6xl lg:text-[4.4rem]">
              Helping engineering organizations build better ways of working.
            </h1>
            <div className="prose-body mt-8 max-w-xl">
              <p>
                I'm Samuel, an engineering leader with a background in software engineering,
                organizational improvement and developing effective teams.
              </p>
              <p>
                I work with engineering organizations and their leaders to understand what's holding
                them back and change how they operate.
              </p>
              <p>
                Whether that's taking a fresh look at an entire engineering department, tackling a
                specific challenge or helping a new engineering manager find their feet, I enjoy
                working with people to make things better.
              </p>
            </div>
            <div className="mt-10">
              <CtaLink />
            </div>
          </div>
          <figure className="relative lg:col-span-5">
            <img
              src={SITE.photo}
              alt="Samuel Massari speaking on stage at an engineering conference"
              width={1024}
              height={1280}
              fetchPriority="high"
              className="relative aspect-[4/5] w-full object-cover object-top"
            />
            <figcaption className="mt-4 text-sm text-muted-foreground">
              On stage, sharing lessons from engineering leadership
            </figcaption>
          </figure>
        </div>
      </section>

      {/* What I can help with */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="text-4xl md:text-5xl">What I can help with</h2>
          </div>
          <div className="prose-body md:col-span-6 md:col-start-7">
            <p>
              Every engineering organization has its own challenges. Sometimes the problem is
              obvious; sometimes the symptoms have been there for years without anyone quite
              understanding what's causing them.
            </p>
            <p>I work with organizations and individuals in a few different ways.</p>
          </div>
        </div>
        <ul className="mt-16 border-t">
          {OFFERINGS.map((o) => (
            <li key={o.title} className="border-b">
              <Link
                to={o.to}
                className="group grid gap-4 py-10 transition-colors hover:bg-card md:grid-cols-12 md:px-4"
              >
                <h3 className="text-2xl md:col-span-4 md:text-3xl">{o.title}</h3>
                <p className="leading-relaxed text-muted-foreground md:col-span-7">{o.body}</p>
                <ArrowUpRight
                  className="h-5 w-5 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 md:col-span-1 md:justify-self-end"
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Not sure */}
      <section className="bg-accent">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-20 md:grid-cols-12 md:items-center">
          <h2 className="text-4xl md:col-span-5 md:text-5xl">Not sure what you need?</h2>
          <div className="md:col-span-6 md:col-start-7">
            <div className="prose-body">
              <p>
                Most engagements combine elements of these, and I'm happy to shape the work around
                what will actually be most useful.
              </p>
            </div>
            <div className="mt-8">
              <CtaLink variant="outline">Tell me what's going on</CtaLink>
            </div>
          </div>
        </div>
      </section>

      {/* How I work */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="max-w-3xl text-4xl md:text-5xl">A little about how I work</h2>
        <blockquote className="mt-14 max-w-4xl border-l-2 border-terracotta pl-6 font-serif text-3xl leading-snug md:pl-10 md:text-4xl">
          I believe most engineering problems are more complicated than they first appear.
        </blockquote>
        <div className="mt-16 grid gap-px bg-border md:grid-cols-3">
          {[
            {
              k: "Diagnose",
              t: "Unpredictable delivery, frustrated teams and ineffective processes are often symptoms of something deeper. Finding the actual problem comes first.",
            },
            {
              k: "Collaborate",
              t: "My approach is practical and collaborative. I like to understand how things work today, involve the people closest to the problems and build a path towards something better.",
            },
            {
              k: "Experiment",
              t: "That doesn't mean introducing sweeping changes or imposing processes for the sake of it. Often the best place to start is a few achievable improvements, some early wins and momentum built through experimentation.",
            },
          ].map((s) => (
            <div key={s.k} className="bg-background p-8">
              <h3 className="text-2xl">{s.k}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{s.t}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 grid gap-10 md:grid-cols-12">
          <p className="prose-body md:col-span-6">
            Those early wins matter beyond the immediate results. They help create a culture where
            people feel empowered to challenge existing ways of working, raise problems and take
            ownership of making things better.
          </p>
          <p className="font-serif text-2xl leading-snug text-primary md:col-span-5 md:col-start-8">
            The goal isn't just to solve today's problems. It's to leave behind an environment where
            continuous improvement keeps going after I'm gone.
          </p>
        </div>
      </section>

      {/* Experience */}
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-12">
          <div className="md:col-span-6">
            <h2 className="text-4xl md:text-5xl">Experience matters, but so does perspective.</h2>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <div className="space-y-5 text-lg leading-relaxed opacity-85">
              <p>
                My career has taken me from software engineering and industrial AI to engineering
                management and working alongside executive leadership.
              </p>
              <p>
                I've experienced engineering organizations from several perspectives: as an
                individual contributor, as a manager and as a partner to senior engineering
                leadership.
              </p>
              <p>
                That combination has shaped how I approach organizational challenges and how I work
                with the people facing them.
              </p>
            </div>
            <Link
              to="/about"
              className="group mt-8 inline-flex items-center gap-2 border-b border-ink-foreground/40 pb-1 text-sm hover:border-ink-foreground"
            >
              More about my story
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <ClosingCta title="Tell me what you're working on.">
        <p>
          Whether you're trying to improve an engineering organization, navigating a challenge as a
          leader or considering your first steps into management, I'd be happy to hear what you're
          working on.
        </p>
        <p>
          I take on work where there's a genuine opportunity to make a difference and confidence on
          both sides that we will. If that isn't there, it's probably not the right fit, and that's
          fine.
        </p>
      </ClosingCta>
    </>
  );
}
