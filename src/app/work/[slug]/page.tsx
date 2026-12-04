import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cover } from "@/components/Cover";
import { getProject, projects } from "@/data/site";

type Params = { slug: string };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const project = getProject(params.slug);
  if (!project) return { title: "Work" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default function CaseStudy({ params }: { params: Params }) {
  const project = getProject(params.slug);
  if (!project) notFound();

  return (
    <article className="mx-auto max-w-page px-5 py-14 md:px-8 md:py-20">
      <Link href="/work" className="text-sm text-signal hover:text-ivory">
        All work
      </Link>
      <p className="mt-8 text-[11px] uppercase tracking-[0.28em] text-signal">
        {project.kind === "studio" ? "Studio" : "Engagement"} · {project.place}
      </p>
      <h1 className="mt-3 max-w-4xl font-serif text-5xl text-ivory md:text-7xl">{project.title}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">{project.summary}</p>

      {project.stats && project.stats.length > 0 && (
        <dl className="mt-10 grid gap-8 border border-white/10 bg-panel px-6 py-8 sm:grid-cols-3 md:px-10">
          {project.stats.map((stat) => (
            <div key={stat.label}>
              <dt className="font-serif text-4xl text-ivory md:text-5xl">{stat.value}</dt>
              <dd className="mt-2 text-sm text-mute">{stat.label}</dd>
              {stat.detail && <dd className="mt-1 text-sm text-signal">{stat.detail}</dd>}
            </div>
          ))}
        </dl>
      )}

      <div className="mt-10">
        <Cover kind={project.cover} label={project.title} slug={project.slug} />
      </div>

      <dl className="mt-10 grid gap-6 border-y border-white/10 py-6 sm:grid-cols-2 md:grid-cols-4">
        {[
          ["Role", project.role],
          ["When", project.period],
          ["Client", project.client],
          ["Place", project.place],
        ].map(([label, value]) => (
          <div key={label}>
            <dt className="text-[11px] uppercase tracking-[0.18em] text-mute">{label}</dt>
            <dd className="mt-2 text-sm text-ivory">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-12 grid gap-12 md:grid-cols-12">
        <div className="grid gap-5 md:col-span-7">
          {project.story.map((paragraph) => (
            <p key={paragraph} className="leading-relaxed text-ivory/90">
              {paragraph}
            </p>
          ))}
        </div>
        <aside className="md:col-span-5">
          <p className="text-[11px] uppercase tracking-[0.22em] text-signal">What shipped</p>
          <ul className="mt-4 grid gap-3">
            {project.outcomes.map((item) => (
              <li key={item} className="border-t border-white/10 pt-3 text-sm leading-relaxed text-mute">
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[11px] uppercase tracking-[0.22em] text-signal">Stack</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <li key={item} className="border border-white/10 px-2.5 py-1 text-[11px] uppercase tracking-[0.14em] text-mute">
                {item}
              </li>
            ))}
          </ul>
          {project.href && (
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex bg-signal px-5 py-3 text-sm font-medium text-white hover:bg-white hover:text-ink"
            >
              Visit {project.href.replace("https://", "")}
            </a>
          )}
        </aside>
      </div>
    </article>
  );
}
