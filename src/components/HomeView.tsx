import Link from "next/link";
import { Cover } from "@/components/Cover";
import { ContactForm } from "@/components/ContactForm";
import {
  engagements,
  marquee,
  practice,
  roles,
  site,
  skillGroups,
  studioProjects,
} from "@/data/site";

export function HomeView() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="mx-auto max-w-page px-5 pb-16 pt-14 md:px-8 md:pb-24 md:pt-20">
          <p className="text-[11px] uppercase tracking-[0.32em] text-signal">
            {site.name} · {site.city}
          </p>
          <h1 className="mt-6 font-serif text-[clamp(3.5rem,9vw,7.6rem)] font-semibold leading-[0.88] text-ivory">
            Shravan
            <span className="block italic">Pathipaka</span>
          </h1>
          <div className="mt-6 h-0.5 w-16 bg-signal" aria-hidden />
          <div className="mt-10 grid items-end gap-8 md:grid-cols-12">
            <p className="font-serif text-2xl leading-snug text-ivory md:col-span-7 md:text-[2rem]">
              I build sales-driven websites, then stay with them while they run.
            </p>
            <p className="text-base leading-relaxed text-mute md:col-span-5">
              Web development for a business that needs an e-commerce website, not a brochure.{" "}
              {site.name} ships shops that have to make revenue. Radha Collections did ₹2.14 crore and
              30,000+ orders in six months.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/#work"
              className="bg-signal px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white hover:text-ink"
            >
              See the work
            </Link>
            <a
              href={`mailto:${site.email}`}
              className="border border-white/20 px-5 py-3 text-sm text-ivory transition-colors hover:border-signal"
            >
              {site.email}
            </a>
            <Link
              href={site.resume}
              className="px-5 py-3 text-sm text-mute underline decoration-signal/70 underline-offset-4 hover:text-ivory"
            >
              Resume
            </Link>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 text-sm text-mute underline decoration-signal/70 underline-offset-4 hover:text-ivory"
            >
              LinkedIn
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 text-sm text-mute underline decoration-signal/70 underline-offset-4 hover:text-ivory"
            >
              Instagram
            </a>
          </div>
          <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 md:grid-cols-4">
            {[
              ["Since", "2016"],
              ["Based", "Hyderabad"],
              ["Studio shops", "03 live"],
              ["Development", "Drives sales"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-[11px] uppercase tracking-[0.22em] text-mute">{label}</dt>
                <dd className="mt-2 font-serif text-2xl text-ivory">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="overflow-hidden border-b border-white/10 py-4">
        <div className="marquee-track flex w-max gap-10 pr-10">
          {[...marquee, ...marquee].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="text-[11px] uppercase tracking-[0.28em] text-mute"
            >
              {item}
              <span className="ml-10 text-signal">·</span>
            </span>
          ))}
        </div>
      </div>

      <section id="work" className="scroll-mt-24 border-b border-white/10">
        <div className="mx-auto max-w-page px-5 py-16 md:px-8 md:py-24">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-signal">01 — Studio</p>
              <h2 className="mt-3 font-serif text-4xl text-ivory md:text-6xl">Shops that are live.</h2>
            </div>
            <Link href="/work" className="hidden text-sm text-signal md:inline">
              All work
            </Link>
          </div>
          <p className="mt-6 max-w-2xl text-mute">
            Three storefronts shipped under {site.name}. Radha Collections, on the same Next.js stack
            as this site, cleared ₹2 crore in its first six months. LNS Brand and Manish Jewels are
            jewellery commerce, in Hyderabad and Dubai.
          </p>

          {studioProjects
            .filter((project) => project.stats?.length)
            .map((project) => (
              <div key={`${project.slug}-result`} className="mt-12 border border-white/10 bg-panel px-6 py-8 md:px-10">
                <p className="text-[11px] uppercase tracking-[0.28em] text-signal">
                  {project.title} · {project.period}
                </p>
                <dl className="mt-6 grid gap-8 sm:grid-cols-3">
                  {project.stats?.map((stat) => (
                    <div key={stat.label}>
                      <dt className="font-serif text-4xl text-ivory md:text-5xl">{stat.value}</dt>
                      <dd className="mt-2 text-sm text-mute">{stat.label}</dd>
                      {stat.detail && <dd className="mt-1 text-sm text-signal">{stat.detail}</dd>}
                    </div>
                  ))}
                </dl>
              </div>
            ))}

          <div className="mt-16 grid gap-16">
            {studioProjects.map((project, index) => (
              <article
                key={project.slug}
                className="grid items-center gap-8 md:grid-cols-12 md:gap-12"
              >
                <Link
                  href={`/work/${project.slug}`}
                  className={`group block md:col-span-7 ${index % 2 === 1 ? "md:order-2" : ""}`}
                >
                  <div className="overflow-hidden">
                    <div className="transition-transform duration-700 group-hover:scale-[1.02]">
                      <Cover kind={project.cover} label={project.title} slug={project.slug} />
                    </div>
                  </div>
                </Link>
                <div className={`md:col-span-5 ${index % 2 === 1 ? "md:order-1" : ""}`}>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-signal">
                    0{index + 1} · {project.place}
                  </p>
                  <h3 className="mt-3 font-serif text-4xl text-ivory md:text-5xl">
                    <Link href={`/work/${project.slug}`} className="hover:text-signal">
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-4 leading-relaxed text-mute">{project.summary}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.stack.slice(0, 4).map((item) => (
                      <li
                        key={item}
                        className="border border-white/10 px-2.5 py-1 text-[11px] uppercase tracking-[0.14em] text-mute"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-5 text-sm">
                    <Link href={`/work/${project.slug}`} className="text-signal hover:text-ivory">
                      Case study
                    </Link>
                    {project.href && (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-mute hover:text-ivory"
                      >
                        {project.href.replace("https://", "")}
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-panel/60">
        <div className="mx-auto max-w-page px-5 py-16 md:px-8 md:py-24">
          <p className="text-[11px] uppercase tracking-[0.28em] text-signal">02 — Platforms</p>
          <h2 className="mt-3 max-w-3xl font-serif text-4xl text-ivory md:text-6xl">
            The systems behind larger catalogs.
          </h2>
          <div className="mt-10 border-t border-white/10">
            {engagements.map((project, index) => (
              <div
                key={project.slug}
                className="grid gap-2 border-b border-white/10 py-5 md:grid-cols-12 md:items-baseline md:gap-6"
              >
                <Link
                  href={`/work/${project.slug}`}
                  className="group contents"
                >
                  <span className="text-[11px] tracking-[0.18em] text-mute md:col-span-1">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-serif text-2xl text-ivory transition-colors group-hover:text-signal md:col-span-4">
                    {project.title}
                  </span>
                </Link>
                <span className="text-sm text-mute md:col-span-4">
                  {project.client}
                  {project.href && (
                    <>
                      {" · "}
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-signal hover:text-ivory"
                      >
                        {project.href.replace("https://", "")}
                      </a>
                    </>
                  )}
                </span>
                <span className="text-sm text-mute md:col-span-3 md:text-right">{project.period}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="scroll-mt-24 border-b border-white/10">
        <div className="mx-auto max-w-page px-5 py-16 md:px-8 md:py-24">
          <p className="text-[11px] uppercase tracking-[0.28em] text-signal">For a business</p>
          <h2 className="mt-3 max-w-3xl font-serif text-4xl text-ivory md:text-6xl">
            Web development for an e-commerce website that has to sell.
          </h2>
          <p className="mt-6 max-w-2xl leading-relaxed text-mute">
            If you are looking for web development because your business needs an online store, this
            is the work. {site.name}, led by {site.person} in Hyderabad, builds e-commerce websites
            and the systems under them: catalog, checkout, payments, shipping, and an admin your team
            can run. Magento, Next.js, or WooCommerce, chosen for how you sell. Then the site stays
            up while the orders come in.
          </p>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              ["E-commerce websites", "A shop for your products, with checkout and payments, built for the way your business actually sells."],
              ["Web development", "Custom development when a template cannot carry the catalog, the pricing, or the integrations."],
              ["After launch", "The same person who builds the site stays with it. Radha Collections is the proof: ₹2.14 crore in six months."],
            ].map(([title, body]) => (
              <li key={title} className="border-t border-white/10 pt-4">
                <h3 className="font-serif text-2xl text-ivory">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{body}</p>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className="mt-10 inline-flex bg-signal px-5 py-3 text-sm font-medium text-white hover:bg-white hover:text-ink"
          >
            Talk about your e-commerce website
          </Link>
        </div>
      </section>

      <section id="practice" className="scroll-mt-24 border-b border-white/10">
        <div className="mx-auto max-w-page px-5 py-16 md:px-8 md:py-24">
          <p className="text-[11px] uppercase tracking-[0.28em] text-signal">03 — Practice</p>
          <h2 className="mt-3 max-w-3xl font-serif text-4xl text-ivory md:text-6xl">
            What the studio actually takes on.
          </h2>
          <div className="mt-12 grid gap-px bg-white/10 md:grid-cols-2">
            {practice.map((item) => (
              <article key={item.index} className="bg-ink p-6 md:p-8">
                <p className="text-[11px] tracking-[0.22em] text-signal">{item.index}</p>
                <h3 className="mt-4 font-serif text-3xl text-ivory">{item.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-mute">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="scroll-mt-24 border-b border-white/10">
        <div className="mx-auto max-w-page px-5 py-16 md:px-8 md:py-24">
          <p className="text-[11px] uppercase tracking-[0.28em] text-signal">04 — Experience</p>
          <h2 className="mt-3 font-serif text-4xl text-ivory md:text-6xl">A decade in commerce.</h2>
          <ol className="mt-12">
            {roles.map((role) => (
              <li
                key={role.org}
                className="grid gap-3 border-t border-white/10 py-8 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-4">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-signal">{role.period}</p>
                  <h3 className="mt-2 font-serif text-3xl text-ivory">{role.org}</h3>
                  <p className="mt-2 text-sm text-mute">{role.place}</p>
                </div>
                <div className="md:col-span-8">
                  <p className="text-sm text-ivory">{role.title}</p>
                  <ul className="mt-4 grid gap-2">
                    {role.points.map((point) => (
                      <li key={point} className="leading-relaxed text-mute">
                        {point}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {role.stack.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-white/20 px-3 py-1 text-xs text-ivory"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
          <div className="border-t border-white/10 pt-8">
            <p className="text-[11px] uppercase tracking-[0.22em] text-signal">Education</p>
            <p className="mt-3 font-serif text-2xl text-ivory">
              B.Tech, Information Technology
            </p>
            <p className="mt-2 max-w-xl text-mute">
              Jyothishmathi Institute of Technological Sciences, affiliated to JNTU. 2011 — 2015.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-panel/40">
        <div className="mx-auto max-w-page px-5 py-16 md:px-8 md:py-24">
          <p className="text-[11px] uppercase tracking-[0.28em] text-signal">05 — Capabilities</p>
          <h2 className="mt-3 font-serif text-4xl text-ivory md:text-5xl">The bench.</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-4">
            {skillGroups.map((group) => (
              <div key={group.title}>
                <h3 className="font-serif text-2xl text-ivory">{group.title}</h3>
                <ul className="mt-4 grid gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="text-sm leading-relaxed text-mute">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24">
        <div className="mx-auto grid max-w-page gap-12 px-5 py-16 md:grid-cols-12 md:px-8 md:py-24">
          <div className="md:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.28em] text-signal">06 — Contact</p>
            <h2 className="mt-3 font-serif text-4xl text-ivory md:text-6xl">Tell me about the shop.</h2>
            <p className="mt-5 leading-relaxed text-mute">
              A new storefront, a Magento rescue, or an integration that should not live inside the
              request. Write directly, or use the note.
            </p>
            <div className="mt-8 grid gap-3 text-sm">
              <a className="text-signal hover:text-ivory" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              <a className="text-ivory hover:text-signal" href={site.phoneHref}>
                {site.phone}
              </a>
              <a className="text-mute hover:text-ivory" href={site.whatsapp} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
              <a className="text-mute hover:text-ivory" href={site.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a className="text-mute hover:text-ivory" href={site.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
              <p className="text-mute">{site.city}</p>
            </div>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
