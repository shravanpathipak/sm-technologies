import type { Metadata } from "next";
import Link from "next/link";
import { Cover } from "@/components/Cover";
import { projects } from "@/data/site";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Storefronts and commerce platforms by Shravan Pathipaka and S&M Technologies.",
};

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-page px-5 py-16 md:px-8 md:py-20">
      <p className="text-[11px] uppercase tracking-[0.28em] text-signal">Selected work</p>
      <h1 className="mt-3 max-w-3xl font-serif text-5xl text-ivory md:text-7xl">
        Shops, portals, and the platforms under them.
      </h1>
      <div className="mt-14 grid gap-10 md:grid-cols-2">
        {projects.map((project) => (
          <Link key={project.slug} href={`/work/${project.slug}`} className="group block">
            <Cover kind={project.cover} label={project.title} slug={project.slug} />
            <div className="mt-4 flex items-baseline justify-between gap-4">
              <h2 className="font-serif text-3xl text-ivory group-hover:text-signal">{project.title}</h2>
              <span className="text-[11px] uppercase tracking-[0.16em] text-mute">
                {project.kind === "studio" ? "Studio" : "Platform"}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-mute">{project.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
