function publicSiteUrl() {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3010").trim();
  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return withProtocol.replace(/\/$/, "");
}

export const site = {
  name: "S&M Technologies",
  person: "Shravan Pathipaka",
  role: "Senior Magento Developer · Lead Software Engineer",
  city: "Hyderabad, India",
  email: "shravanpathipaka148@gmail.com",
  phone: "+91 90148 14809",
  phoneHref: "tel:+919014814809",
  whatsapp: "https://wa.me/919014814809",
  instagram: "https://www.instagram.com/s_and_m_technologies/",
  linkedin: "https://www.linkedin.com/in/shravanpathipaka/",
  url: publicSiteUrl(),
  resume: "/shravan-pathipaka-resume.pdf",
} as const;

export type CoverKind = "radha" | "lns" | "manish" | "platform";

export type Stat = {
  value: string;
  label: string;
  detail?: string;
};

export type Project = {
  slug: string;
  title: string;
  client: string;
  href?: string;
  period: string;
  role: string;
  place: string;
  kind: "studio" | "engagement";
  summary: string;
  cover: CoverKind;
  services: string[];
  stack: string[];
  story: string[];
  outcomes: string[];
  stats?: Stat[];
};

export const projects: Project[] = [
  {
    slug: "radha-collections",
    title: "Radha Collections",
    client: "Radha Collections",
    href: "https://radhacollections.com",
    period: "Launched 1 May 2026",
    role: "Product engineering",
    place: "Hyderabad",
    kind: "studio",
    cover: "radha",
    summary:
      "Launched 1 May 2026 and did ₹2,14,54,885.22 in sales — over ₹2 crore — across 30,000+ orders in the first six months. A custom commerce platform for sarees, maggam blouses, and festive edits.",
    stats: [
      { value: "₹2.14 Cr", label: "Sales in the first 6 months", detail: "₹2,14,54,885.22" },
      { value: "30,000+", label: "Orders" },
      { value: "1 May 2026", label: "Launch" },
    ],
    services: ["Storefront", "Admin", "Payments", "Shipping", "Inventory"],
    stack: [
      "Next.js 14",
      "React",
      "NestJS",
      "PostgreSQL",
      "Razorpay",
      "Paytm",
      "Shiprocket",
    ],
    story: [
      "Radha Collections has been in business since 2020. The shop went live on 1 May 2026, and in the first six months it recorded ₹2,14,54,885.22 in sales, a little over ₹2 crore, across more than 30,000 orders.",
      "Radha Collections needed a shop that could carry a large ethnic catalog without feeling like a generic template. The storefront is a Next.js application. Orders, catalog, customers, and content sit on a NestJS API backed by PostgreSQL.",
      "Checkout takes Razorpay and Paytm. Shipping runs through Shiprocket, with room for manual courier handoff when a parcel needs a person. Inventory is ledgered so a stock change stays explainable after the sale.",
    ],
    outcomes: [
      "₹2,14,54,885.22 in sales and 30,000+ orders in the first six months.",
      "Live at radhacollections.com, with category merchandising for maggam, computer work, and sarees.",
      "Pan-India and worldwide shipping, with payments, inventory, and a staff admin in the same application.",
    ],
  },
  {
    slug: "lns-brand",
    title: "LNS Brand",
    client: "Sri LNS Brand Jewellery",
    href: "https://lnsbrand.com",
    period: "Studio build",
    role: "Storefront engineering",
    place: "Hyderabad",
    kind: "studio",
    cover: "lns",
    summary:
      "A jewellery shop for handmade haarams, necksets, earrings, and bridal pieces. The catalog is built to sell custom work, not just list SKUs.",
    services: ["WooCommerce", "Catalog", "Merchandising", "Store operations"],
    stack: ["WordPress", "WooCommerce", "Elementor", "PHP"],
    story: [
      "LNS Brand sells handmade jewellery from Dilsukhnagar, with haarams, black beads, hip belts, and one-off bridal sets made to order. The site had to read as a workshop, with a catalog a customer can actually browse.",
      "The shop runs on WordPress and WooCommerce, with category architecture for haarams, earrings, necklaces, bangles, and accessories, plus sale merchandising on the pieces that move.",
      "Custom-order messaging sits next to the catalog so a haaram that does not exist yet can still start as a conversation.",
    ],
    outcomes: [
      "Live at lnsbrand.com with a full jewellery taxonomy and offer pricing.",
      "A storefront shaped around handmade and bridal commissions.",
      "Day-to-day catalog editing left in a system the shop can run.",
    ],
  },
  {
    slug: "manish-jewels",
    title: "Manish Jewels",
    client: "Manish Jewels",
    href: "https://manishjewels.com",
    period: "Studio build",
    role: "Commerce engineering",
    place: "Dubai",
    kind: "studio",
    cover: "manish",
    summary:
      "Certified diamond jewellery for Dubai: engagement rings, solitaires, and tennis bracelets, presented as a showroom that also sells.",
    services: ["Storefront", "Catalog", "Product storytelling"],
    stack: ["Custom commerce", "PHP", "Responsive storefront"],
    story: [
      "Manish Jewels is a Dubai house for certified diamonds — engagement rings, solitaires, and bracelets — open seven days. The site has to carry that showroom tone and still function as a catalog.",
      "The build is a custom commerce storefront rather than a theme dropped onto a generic shop. Product storytelling, contact, and the diamond catalog sit in one place a buyer in the UAE can use.",
    ],
    outcomes: [
      "Live at manishjewels.com for custom engagement rings and certified diamonds.",
      "A storefront aimed at high-consideration jewellery, not fast fashion.",
      "Showroom hours, location, and enquiry paths kept next to the catalog.",
    ],
  },
  {
    slug: "defy-medical",
    title: "Defy Medical",
    client: "Archetype · Defy Medical",
    href: "https://www.defymedicalstore.com",
    period: "Sep 2025 — present",
    role: "Senior Magento Developer / Lead Software Engineer",
    place: "Remote",
    kind: "engagement",
    cover: "platform",
    summary:
      "Digital transformation of Defy Medical’s commerce stack, covering TestDefy and a high-volume patient portal. Storefront, .NET APIs, and the workflows around labs, credits, and couriers.",
    services: ["Magento 2.4", ".NET APIs", "Patient portal", "Release leadership"],
    stack: [
      "Magento 2.4",
      ".NET",
      "REST",
      "PHP",
      "MySQL",
      "PHTML",
      "JavaScript",
    ],
    story: [
      "The work is a full modernization of the Defy Medical ecosystem: the TestDefy storefront and the patient portal, from theme architecture through the APIs that feed mobile and clinical flows.",
      "Theme work covered product detail, the homepage, and authentication, then removed obsolete theme dependencies so the frontend could stay modular. Backend work spans Magento business logic and .NET services.",
      "Release planning and Agile coordination sit with the same ownership, so production changes land without taking the portal down.",
    ],
    outcomes: [
      "About 96 deliverables: 60 features, and 36 .NET API changes — 14 new enterprise APIs and 22 upgrades.",
      "Patient workflows extended across catalogs, store credit, lab scheduling, couriers, and push notifications.",
      "Theme standards cleaned up so later releases are not trapped in a legacy skin.",
    ],
  },
  {
    slug: "srs-distribution",
    title: "SRS Distribution",
    client: "GBIT India · SRS Distribution",
    href: "https://www.srsdistribution.com",
    period: "Jun 2024 — Aug 2025",
    role: "Lead Software Engineer",
    place: "Hyderabad",
    kind: "engagement",
    cover: "platform",
    summary:
      "Enterprise Magento 2.4.6 for distribution: custom modules, a quote pipeline on RabbitMQ and Azure Functions, and GraphQL for catalogs and customer pricing.",
    services: ["Magento modules", "Queues", "GraphQL", "Pricing APIs"],
    stack: [
      "Magento 2.4.6",
      "RabbitMQ",
      "Azure Functions",
      "GraphQL",
      "PostgreSQL",
      "PHP",
    ],
    story: [
      "SRS needed Magento to survive messy customer-data events, not just render a catalog. Modules, interceptors, and observers handle lifecycle actions that a stock install leaves on the floor.",
      "Quote events leave Magento through RabbitMQ and Azure Functions and land in PostgreSQL, so downstream systems are not waiting on a PHP request. GraphQL and REST expose catalog, quote, and customer pricing to client systems.",
      "Cron observers cover quote follow-up, notifications, and order reconciliation. Reviews and Monolog keep the microservices observable.",
    ],
    outcomes: [
      "Async quote pipeline from Magento into an external PostgreSQL store.",
      "GraphQL and REST contracts for catalog, quote, and customer-specific pricing.",
      "Automated follow-up and reconciliation instead of a queue of manual checks.",
    ],
  },
  {
    slug: "aseel",
    title: "Aseel Marketplace",
    client: "Aseelapp.com",
    href: "https://aseelapp.com",
    period: "Nov 2022 — May 2024",
    role: "Full Stack Developer",
    place: "United Kingdom",
    kind: "engagement",
    cover: "platform",
    summary:
      "A multi-vendor marketplace on Magento 2, with vendor dashboards, geo-aware pricing, Algolia search, and mobile APIs.",
    services: ["Marketplace", "Search", "Payments", "Mobile APIs"],
    stack: ["Magento 2", "Algolia", "Stripe", "Link", "OpenAPI", "REST"],
    story: [
      "The marketplace was built from an empty Magento 2 install: vendor dashboards, landing pages, and a directory buyers can browse. That is a different product from a single-brand shop.",
      "An IP-based pricing module handles geo-targeted currencies and international tax. Algolia serves catalog search. Payments cover Link, Stripe, and subscriptions, with shipping calculated for the vendor model.",
      "OpenAPI specs and REST endpoints keep the mobile clients in sync with the same catalog and orders.",
    ],
    outcomes: [
      "Vendor onboarding, dashboards, and directory browsing on Magento 2.",
      "Localized currency and tax from the buyer’s location.",
      "Search and a documented API surface for the mobile app.",
    ],
  },
  {
    slug: "trillion-bits",
    title: "Custom Commerce Modules",
    client: "Trillion-bits India",
    period: "Sep 2021 — Dec 2022",
    role: "Lead Software Engineer",
    place: "Bangalore",
    kind: "engagement",
    cover: "platform",
    summary:
      "Ground-up Magento 2 storefronts, including a bundle module that sells up to 32 products as one SKU, plus GST and payment integrations.",
    services: ["Theme architecture", "Bundles", "Tax", "Payments"],
    stack: ["Magento 2", "Blank theme", "PayU", "Stripe", "MySQL", "PHP"],
    story: [
      "Storefronts were authored on the Magento blank theme as real modular themes, not a purchased skin with the logo swapped. The interesting work was in the catalog model.",
      "A custom bundle module lets merchandisers combine up to 32 discrete products into a single SKU, configured from the admin. Grouped-product options and a GST module cover multi-state tax and invoicing.",
      "PayU and Stripe handle payment, with carrier rating APIs for shipping at checkout.",
    ],
    outcomes: [
      "Bundle products of up to 32 components, fully admin-configured.",
      "GST and regional tax with automated invoicing.",
      "Themes built to stay fast on the blank-theme architecture.",
    ],
  },
  {
    slug: "al-kindi",
    title: "Saksooka",
    client: "Al-Kindi Groups",
    href: "https://www.saksooka.com",
    period: "Sep 2019 — Sep 2021",
    role: "Magento 2 & Python Developer",
    place: "Saudi Arabia · saksooka.com",
    kind: "engagement",
    cover: "platform",
    summary:
      "Saksooka.com, the store for Al-Kindi Groups. Arabic RTL and English, Dear Inventory, regional payments, and a cache stack tuned so the shop stays fast while it sells.",
    services: ["RTL storefront", "Inventory sync", "Payments", "Performance"],
    stack: [
      "Magento 2",
      "Claue",
      "Dear Inventory",
      "WhatsApp",
      "Varnish",
      "Redis",
      "Python",
    ],
    story: [
      "The public shop is saksooka.com, built for Al-Kindi Groups. It runs Arabic and English, with RTL layout and a language toggle, on an optimized Claue theme. The point of the build was a store that could take orders in the region, not a brochure.",
      "Dear Inventory syncs stock both ways, including bulk purchase orders and multi-warehouse catalog updates. FreshChat and WhatsApp cover support, tracking alerts, and bot journeys.",
      "Checkout speaks the region: MADA, Visa, Tabby, Aramex, SMSA, and UPS. Hosting on Nexcess uses Varnish, Redis, and a CDN so the storefront holds up.",
    ],
    outcomes: [
      "Live at saksooka.com, with Arabic RTL and English on one catalog.",
      "Bi-directional stock with Dear Inventory across warehouses.",
      "Regional pay and ship, with Varnish and Redis in front of Magento.",
    ],
  },
  {
    slug: "kloc",
    title: "Magento storefronts",
    client: "KLOC Technologies",
    period: "Jan 2019 — Sep 2019",
    role: "Software Engineer",
    place: "Bangalore",
    kind: "engagement",
    cover: "platform",
    summary:
      "Bespoke Magento 2 sites and themes, with Dear Inventory, WhatsApp, and checkout performance work on MySQL.",
    services: ["Themes", "Inventory", "Checkout performance"],
    stack: ["Magento 2", "Dear Inventory", "WhatsApp", "FreshChat", "MySQL"],
    story: [
      "The brief was custom Magento 2 websites that stayed consistent across browsers and still looked like the brand, not the demo theme.",
      "Inventory sync with Dear, and customer messaging through WhatsApp and FreshChat, were part of the same build. On the database side, indexing and query shape were tightened so checkout stopped waiting on the catalog.",
    ],
    outcomes: [
      "Custom themes shipped with brand-level consistency.",
      "Stock and support conversations wired into the store.",
      "Checkout paths sped up by fixing MySQL and index bottlenecks.",
    ],
  },
  {
    slug: "innerwear",
    title: "Innerwear.com",
    client: "KVKK Fashions",
    period: "Jul 2018 — Dec 2018",
    role: "Software Engineer",
    place: "Hyderabad",
    kind: "engagement",
    cover: "platform",
    summary:
      "Full lifecycle of the Innerwear.com Magento 2 shop, including in-store purchase and affiliate tracking on the product page.",
    services: ["Magento 2", "Omnichannel", "Affiliates"],
    stack: ["Magento 2", "PHP", "MySQL", "JavaScript"],
    story: [
      "Innerwear.com was taken from setup through deployment on Magento 2. The retail side of the business had to meet the website, not live in a separate spreadsheet.",
      "An in-store purchase module connects physical shops to the digital catalog so a counter order and a web order share the same products. Affiliate tracking on the product page calculates conversions without a third tool bolted on afterwards.",
    ],
    outcomes: [
      "Innerwear.com launched on Magento 2.",
      "Counter sales and the website sharing one catalog.",
      "Affiliate attribution built into the product page.",
    ],
  },
  {
    slug: "mavin",
    title: "NAACP & Electroparts",
    client: "Mavin Infotech",
    period: "May 2016 — Jun 2018",
    role: "Junior Software Developer",
    place: "Hyderabad",
    kind: "engagement",
    cover: "platform",
    summary:
      "Early production work: the NAACP Image Awards voting system, and the Electroparts migration from Magento 1.9 to Magento 2.",
    services: ["Voting systems", "Magento migration"],
    stack: ["Core PHP", "MySQL", "Magento 1", "Magento 2"],
    story: [
      "The NAACP Image Awards voting system needed secure submissions and a live tally. That was Core PHP and MySQL, with the count having to be right while votes were still arriving.",
      "Electroparts moved from Magento 1.9 to Magento 2 with customers and catalog intact. A migration is a data project as much as a theme project, and this one went across without a parallel store.",
    ],
    outcomes: [
      "Voting and tabulation for naacpimageawards.net.",
      "Electroparts.in moved from Magento 1.9 to Magento 2.",
      "Customer and catalog data carried over with the platform.",
    ],
  },
];

export const studioProjects = projects.filter((project) => project.kind === "studio");
export const engagements = projects.filter((project) => project.kind === "engagement");

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export type Role = {
  org: string;
  title: string;
  period: string;
  place: string;
  points: string[];
  stack: string[];
};

export const roles: Role[] = [
  {
    org: "Archetype",
    title: "Senior Magento Developer / Lead Software Engineer",
    period: "Sep 2025 — present",
    place: "Defy Medical · TestDefy · Patient portal",
    points: [
      "Leading the modernization of the commerce ecosystem and the patient portal.",
      "Theme revamps for product detail, homepage, and authentication.",
      "About 96 deliverables, including 14 new .NET APIs and 22 API upgrades.",
    ],
    stack: ["Magento", "Adobe Commerce", ".NET", "REST"],
  },
  {
    org: "GBIT India Pvt Ltd",
    title: "Lead Software Engineer",
    period: "Jun 2024 — Aug 2025",
    place: "Hyderabad · SRS Distribution",
    points: [
      "Magento 2.4.6 modules, interceptors, and observers for customer lifecycle events.",
      "RabbitMQ and Azure Functions pipeline syncing quotes to PostgreSQL.",
      "GraphQL and REST for catalog, quote, and customer pricing.",
    ],
    stack: ["Magento", "GraphQL", "RabbitMQ", "PostgreSQL", "Azure"],
  },
  {
    org: "Aseelapp.com",
    title: "Full Stack Developer",
    period: "Nov 2022 — May 2024",
    place: "United Kingdom",
    points: [
      "Multi-vendor marketplace on Magento 2, including vendor dashboards.",
      "Geo pricing, Algolia search, Stripe, Link, and subscriptions.",
      "OpenAPI and REST for two-way mobile synchronization.",
    ],
    stack: ["Magento", "Algolia", "Stripe", "OpenAPI", "REST"],
  },
  {
    org: "Trillion-bits India Pvt Ltd",
    title: "Lead Software Engineer",
    period: "Sep 2021 — Dec 2022",
    place: "Bangalore",
    points: [
      "Magento 2 themes built on the blank theme, as real modules.",
      "Bundle products of up to 32 SKUs, plus grouped options and GST invoicing.",
      "PayU, Stripe, and live carrier shipping rates.",
    ],
    stack: ["Magento", "PHP", "Stripe", "PayU"],
  },
  {
    org: "Al-Kindi Groups",
    title: "Magento 2 & Python Developer",
    period: "Sep 2019 — Sep 2021",
    place: "Saudi Arabia · saksooka.com",
    points: [
      "Bilingual Arabic RTL and English storefront.",
      "Dear Inventory, FreshChat, WhatsApp, MADA, Tabby, Aramex, SMSA, and UPS.",
      "Nexcess with Varnish, Redis, and CDN.",
    ],
    stack: ["Magento", "Python", "Redis", "Varnish"],
  },
  {
    org: "KLOC Technologies Pvt Ltd",
    title: "Software Engineer",
    period: "Jan 2019 — Sep 2019",
    place: "Bangalore",
    points: [
      "Custom Magento 2 sites and themes.",
      "Dear Inventory, WhatsApp, and FreshChat integrations.",
      "MySQL and indexing work on the checkout path.",
    ],
    stack: ["Magento", "PHP", "MySQL"],
  },
  {
    org: "KVKK Fashions Pvt Ltd",
    title: "Software Engineer",
    period: "Jul 2018 — Dec 2018",
    place: "Hyderabad · Innerwear.com",
    points: [
      "Full lifecycle of Innerwear.com on Magento 2.",
      "In-store purchase module tying retail counters to the catalog.",
      "Affiliate tracking on the product page.",
    ],
    stack: ["Magento", "PHP", "MySQL"],
  },
  {
    org: "Mavin Infotech Pvt Ltd",
    title: "Junior Software Developer",
    period: "May 2016 — Jun 2018",
    place: "Hyderabad",
    points: [
      "NAACP Image Awards voting and live tabulation in Core PHP.",
      "Electroparts migrated from Magento 1.9 to Magento 2.",
    ],
    stack: ["PHP", "MySQL", "Magento"],
  },
];

export const skillGroups: { title: string; items: string[] }[] = [
  {
    title: "Platforms",
    items: [
      "Magento 2.4 Open Source & Commerce",
      "Adobe Commerce",
      "Next.js & React",
      "NestJS",
      ".NET APIs",
      "WordPress & WooCommerce",
    ],
  },
  {
    title: "Architecture",
    items: [
      "GraphQL schema design",
      "REST and OpenAPI",
      "RabbitMQ",
      "Azure Functions",
      "AWS SQS",
      "Event observers & plugins",
    ],
  },
  {
    title: "Commerce systems",
    items: [
      "Algolia",
      "Dear Inventory",
      "Razorpay, Paytm, Stripe, PayU",
      "Shiprocket & carrier rating",
      "WhatsApp & FreshChat",
      "Tabby, MADA, regional gateways",
    ],
  },
  {
    title: "Data & delivery",
    items: [
      "PostgreSQL & MySQL",
      "Redis & Varnish",
      "Git and CI/CD",
      "Nginx on Linux VPS",
      "Agile delivery",
      "Core Web Vitals tuning",
    ],
  },
];

export const practice = [
  {
    index: "01",
    title: "Sales-driven shops",
    body: "A site is done when orders arrive and keep arriving. Next.js when checkout is the product. WooCommerce when the team runs the catalog themselves. Then the shop is watched, not handed over and forgotten.",
  },
  {
    index: "02",
    title: "Magento & Adobe Commerce",
    body: "Themes, modules, interceptors, and migrations. The unglamorous work that keeps a large catalog sellable: pricing, tax, bundles, and checkout.",
  },
  {
    index: "03",
    title: "Integrations",
    body: "Payments, search, inventory, shipping, and messaging. Queues when the sync cannot live inside the web request.",
  },
  {
    index: "04",
    title: "APIs",
    body: ".NET services, GraphQL, and REST with OpenAPI, including the contracts mobile apps actually call.",
  },
];

export const marquee = [
  "Magento 2.4",
  "Adobe Commerce",
  "Next.js",
  "NestJS",
  ".NET",
  "GraphQL",
  "RabbitMQ",
  "PostgreSQL",
  "Redis",
  "WooCommerce",
  "Algolia",
  "Razorpay",
  "Stripe",
  "Shiprocket",
];
