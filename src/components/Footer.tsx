import Link from "next/link";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-page flex-col gap-8 px-5 py-10 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <p className="font-serif text-3xl text-ivory">{site.name}</p>
          <p className="mt-2 text-sm text-mute">
            {site.person} · {site.city}
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm md:items-end">
          <a className="text-signal hover:text-ivory" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <a className="text-mute hover:text-ivory" href={site.phoneHref}>
            {site.phone}
          </a>
          <a className="text-mute hover:text-ivory" href={site.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="text-mute hover:text-ivory" href={site.instagram} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <Link href={site.resume} className="text-mute hover:text-ivory">
            Download resume
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-4 text-center text-[11px] uppercase tracking-[0.22em] text-mute md:px-8">
        © {new Date().getFullYear()} {site.name}
      </div>
    </footer>
  );
}
