import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Hire ${site.name} in Hyderabad for web development and an e-commerce website for your business. Talk to ${site.person}.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-page gap-12 px-5 py-16 md:grid-cols-12 md:px-8 md:py-20">
      <div className="md:col-span-5">
        <p className="text-[11px] uppercase tracking-[0.28em] text-signal">Contact</p>
        <h1 className="mt-3 font-serif text-5xl text-ivory md:text-7xl">Start a project.</h1>
        <p className="mt-6 leading-relaxed text-mute">
          {site.name} builds shops that have to sell, then stays on them. If the job is a storefront, a
          Magento rebuild, or an integration, write with what you sell and where it has to run.
        </p>
        <div className="mt-8 grid gap-3">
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
  );
}
