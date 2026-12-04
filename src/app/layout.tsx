import type { Metadata } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/data/site";
import "./globals.css";

const display = localFont({
  src: [
    { path: "../fonts/instrument-sans-latin.woff2", weight: "500 700", style: "normal" },
    { path: "../fonts/instrument-sans-latin-italic.woff2", weight: "500 700", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
});

const sans = localFont({
  src: [{ path: "../fonts/manrope-latin.woff2", weight: "400 700", style: "normal" }],
  variable: "--font-sans",
  display: "swap",
});

const title = "E-commerce Web Development in Hyderabad · S&M Technologies";
const description =
  "S&M Technologies is a web development studio in Hyderabad. Shravan Pathipaka builds e-commerce websites for businesses that need to sell online — Magento, Next.js, and WooCommerce — then keeps them running.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: "%s · S&M Technologies",
  },
  description,
  keywords: [
    "web development",
    "web development company Hyderabad",
    "e-commerce website",
    "ecommerce website development",
    "online store for business",
    "Magento developer",
    "Next.js e-commerce",
    "WooCommerce development",
  ],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: site.person,
      jobTitle: "Web developer and e-commerce engineer",
      email: `mailto:${site.email}`,
      telephone: "+919014814809",
      url: site.linkedin,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Hyderabad",
        addressCountry: "IN",
      },
      sameAs: [site.linkedin, site.instagram],
      knowsAbout: [
        "Web development",
        "E-commerce website development",
        "Magento",
        "Adobe Commerce",
        "Next.js",
        "WooCommerce",
      ],
      worksFor: { "@id": `${site.url}/#studio` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#studio`,
      name: site.name,
      url: site.url,
      email: site.email,
      telephone: "+919014814809",
      description,
      areaServed: ["IN", "AE", "SA", "GB"],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Hyderabad",
        addressCountry: "IN",
      },
      sameAs: [site.instagram, site.linkedin],
      makesOffer: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "E-commerce website development",
            description:
              "Custom e-commerce websites for product businesses, including catalog, checkout, payments, and shipping.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Web development",
            description:
              "Web development for storefronts and the platforms behind them, in Magento, Next.js, and WooCommerce.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="min-h-screen bg-ink font-sans text-ivory antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-signal focus:px-3 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
