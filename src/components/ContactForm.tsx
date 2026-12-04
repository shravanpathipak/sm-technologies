"use client";

import { FormEvent, useState } from "react";
import { site } from "@/data/site";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const company = String(form.get("company") || "").trim();
    const message = String(form.get("message") || "").trim();

    const text = [
      `Hello, I'm ${name}.`,
      `Email: ${email}`,
      company ? `Company: ${company}` : "",
      "",
      message,
    ]
      .filter((line) => line !== "")
      .join("\n");

    window.open(`${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <label className="grid gap-2 text-sm">
        <span className="text-mute">Name</span>
        <input
          required
          name="name"
          autoComplete="name"
          className="border border-white/10 bg-ink px-4 py-3 text-ivory outline-none ring-signal/40 placeholder:text-mute/50 focus:ring-2"
          placeholder="Your name"
        />
      </label>
      <label className="grid gap-2 text-sm">
        <span className="text-mute">Email</span>
        <input
          required
          type="email"
          name="email"
          autoComplete="email"
          className="border border-white/10 bg-ink px-4 py-3 text-ivory outline-none ring-signal/40 placeholder:text-mute/50 focus:ring-2"
          placeholder="you@company.com"
        />
      </label>
      <label className="grid gap-2 text-sm">
        <span className="text-mute">Company</span>
        <input
          name="company"
          autoComplete="organization"
          className="border border-white/10 bg-ink px-4 py-3 text-ivory outline-none ring-signal/40 placeholder:text-mute/50 focus:ring-2"
          placeholder="Optional"
        />
      </label>
      <label className="grid gap-2 text-sm">
        <span className="text-mute">What are you building?</span>
        <textarea
          required
          name="message"
          rows={5}
          className="resize-y border border-white/10 bg-ink px-4 py-3 text-ivory outline-none ring-signal/40 placeholder:text-mute/50 focus:ring-2"
          placeholder="A storefront, a Magento rebuild, an integration..."
        />
      </label>
      <button
        type="submit"
        className="mt-2 bg-signal px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white hover:text-ink"
      >
        Send on WhatsApp
      </button>
      <p className="text-sm text-mute" aria-live="polite">
        {sent
          ? "WhatsApp should be open with your note. Send it from there."
          : "This opens WhatsApp with your note filled in. Nothing is stored on the server."}
      </p>
    </form>
  );
}
