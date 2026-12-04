import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-page px-5 py-24 md:px-8">
      <p className="text-[11px] uppercase tracking-[0.28em] text-signal">404</p>
      <h1 className="mt-3 font-serif text-5xl text-ivory md:text-7xl">That page is not on this site.</h1>
      <Link href="/" className="mt-8 inline-flex bg-signal px-5 py-3 text-sm font-medium text-white hover:bg-white hover:text-ink">
        Back home
      </Link>
    </div>
  );
}
