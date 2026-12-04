"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#practice", label: "Practice" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-page items-center justify-between px-5 md:px-8">
        <Link href="/" className="group flex items-baseline gap-3" onClick={() => setOpen(false)}>
          <span className="font-serif text-2xl tracking-tight text-ivory">S&M</span>
          <span className="hidden text-[11px] uppercase tracking-[0.28em] text-mute sm:inline">
            Technologies
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-mute transition-colors hover:text-ivory"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="border border-signal px-4 py-2 text-sm text-signal transition-colors hover:bg-signal hover:text-white"
          >
            Start a project
          </Link>
        </nav>

        <button
          type="button"
          className="border border-white/15 px-3 py-2 text-xs uppercase tracking-[0.18em] text-ivory md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-white/10 bg-ink md:hidden">
          <nav className="flex flex-col px-5 py-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border-b border-white/10 py-4 text-2xl font-serif"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-6 border border-signal px-4 py-3 text-center text-sm text-signal"
              onClick={() => setOpen(false)}
            >
              Start a project
            </Link>
            <div className="mt-6 flex gap-5 text-sm">
              <a className="text-mute hover:text-ivory" href={site.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a className="text-mute hover:text-ivory" href={site.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
            </div>
            <p className="mt-4 text-sm text-mute">{site.city}</p>
          </nav>
        </div>
      )}
    </header>
  );
}
