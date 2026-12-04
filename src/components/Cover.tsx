import Image from "next/image";
import type { CoverKind } from "@/data/site";

const photos: Record<string, string> = {
  "radha-collections": "/work/radha.png",
  "lns-brand": "/work/lns.png",
  "manish-jewels": "/work/manish.png",
};

export function Cover({
  kind,
  label,
  slug,
}: {
  kind: CoverKind;
  label: string;
  slug: string;
}) {
  const photo = photos[slug];

  return (
    <div data-kind={kind} className="relative aspect-[16/11] overflow-hidden rounded-md border border-white/10 bg-[#101012]">
      {photo ? (
        <Image
          src={photo}
          alt={`${label} e-commerce website`}
          fill
          sizes="(min-width: 768px) 680px, 100vw"
          className={`object-cover ${slug === "manish-jewels" ? "object-left-top" : "object-top"}`}
        />
      ) : (
        <Platform slug={slug} label={label} />
      )}
    </div>
  );
}

function Platform({ slug, label }: { slug: string; label: string }) {
  return (
    <div className="absolute inset-0 flex flex-col bg-[#f4f4f5] text-[#16161a]">
      <div className="flex h-8 shrink-0 items-center gap-1.5 border-b border-black/10 bg-[#ececee] px-3">
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        <span className="ml-2 truncate text-[10px] text-[#666]">{urlFor(slug)}</span>
      </div>
      <div className="min-h-0 flex-1 overflow-hidden">{screenFor(slug, label)}</div>
    </div>
  );
}

function urlFor(slug: string) {
  const urls: Record<string, string> = {
    "defy-medical": "www.defymedicalstore.com",
    "srs-distribution": "www.srsdistribution.com",
    aseel: "aseelapp.com",
    "trillion-bits": "admin.catalog/bundles",
    "al-kindi": "www.saksooka.com",
    kloc: "storefront.preview",
    innerwear: "innerwear.com",
    mavin: "naacpimageawards.net",
  };
  return urls[slug] || "platform";
}

function screenFor(slug: string, label: string) {
  if (slug === "defy-medical") return <Defy />;
  if (slug === "srs-distribution") return <Srs />;
  if (slug === "aseel") return <Aseel />;
  if (slug === "trillion-bits") return <Bundles />;
  if (slug === "al-kindi") return <AlKindi />;
  if (slug === "innerwear") return <Innerwear />;
  if (slug === "mavin") return <Mavin />;
  return <Store label={label} />;
}

function Defy() {
  const rows = [
    ["Lab draw", "Tomorrow, 09:40", "Confirmed"],
    ["Follow-up", "Thu, 14:10", "Scheduled"],
    ["Courier", "Fri, pickup", "In transit"],
  ];
  return (
    <div className="grid h-full grid-cols-[92px_1fr]">
      <aside className="border-r border-black/10 bg-white px-3 py-3 text-[10px] text-[#666]">
        <p className="font-semibold text-[#16161a]">TestDefy</p>
        {["Home", "Labs", "Orders", "Credits"].map((item) => (
          <p key={item} className={`mt-2 ${item === "Labs" ? "text-[#ff2a2a]" : ""}`}>
            {item}
          </p>
        ))}
      </aside>
      <div className="p-3">
        <p className="text-[11px] font-semibold">Patient portal</p>
        <div className="mt-2 border border-black/10 bg-white">
          {rows.map((row) => (
            <div
              key={row[0]}
              className="grid grid-cols-3 border-t border-black/5 px-2 py-1.5 text-[10px] first:border-t-0"
            >
              <span>{row[0]}</span>
              <span className="text-[#666]">{row[1]}</span>
              <span className="text-right">{row[2]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Srs() {
  const rows = [
    ["Q-1842", "North depot", "Queued", "Open"],
    ["Q-1848", "Coastal", "Synced", "Posted"],
    ["Q-1851", "Metro", "Review", "Hold"],
  ];
  return (
    <div className="h-full bg-[#0e0e10] p-3 text-[#f4f4f5]">
      <p className="text-[11px] font-semibold">Quote pipeline</p>
      <p className="text-[10px] text-[#9a9aa3]">RabbitMQ → PostgreSQL</p>
      <div className="mt-2 border border-white/10">
        {rows.map((row) => (
          <div
            key={row[0]}
            className="grid grid-cols-4 border-t border-white/10 px-2 py-1.5 text-[10px] first:border-t-0"
          >
            {row.map((cell) => (
              <span key={cell}>{cell}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Aseel() {
  return (
    <div className="h-full bg-white p-3">
      <p className="text-[11px] font-semibold">Marketplace</p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {["Atlas Goods", "Northwind", "Harbour Co", "Field Supply"].map((name) => (
          <div key={name} className="border border-black/10 p-2">
            <div className="h-8 bg-[#f0f0f2]" />
            <p className="mt-1 text-[10px] font-medium">{name}</p>
            <p className="text-[9px] text-[#777]">Vendor storefront</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Bundles() {
  return (
    <div className="h-full bg-white p-3">
      <p className="text-[11px] font-semibold">Bundle · up to 32 SKUs</p>
      <div className="mt-2 grid grid-cols-4 gap-1.5">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="border border-black/10 p-1">
            <div className="h-7 bg-[#ececf1]" />
            <p className="mt-1 text-[8px] text-[#666]">SKU {index + 1}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function AlKindi() {
  return (
    <div className="h-full bg-white">
      <div className="flex items-center justify-between border-b border-black/10 px-3 py-2">
        <p className="text-[11px] font-semibold">Saksooka</p>
        <p className="text-[10px] text-[#666]">العربية · English</p>
      </div>
      <div className="grid grid-cols-3 gap-2 p-3">
        {["MADA", "Tabby", "Aramex"].map((name) => (
          <div key={name} className="border border-black/10 p-2">
            <div className="h-10 bg-[#f6f1e8]" />
            <p className="mt-1 text-[10px]">{name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Innerwear() {
  const tiles = ["#1d1d1f", "#6b2b3a", "#d7d2cb", "#243044"];
  return (
    <div className="h-full bg-white">
      <div className="border-b border-black/10 px-3 py-2 text-[11px] font-semibold">Innerwear.com</div>
      <div className="grid grid-cols-4 gap-2 p-3">
        {tiles.map((color) => (
          <div key={color}>
            <div className="h-16" style={{ background: color }} />
            <p className="mt-1 text-[9px] text-[#666]">In store · Online</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Mavin() {
  return (
    <div className="grid h-full grid-cols-2">
      <div className="border-r border-black/10 bg-[#111] p-3 text-white">
        <p className="text-[10px] uppercase tracking-[0.16em] text-[#ff2a2a]">Live tally</p>
        <p className="mt-2 font-serif text-3xl">NAACP</p>
        <p className="mt-1 text-[10px] text-white/60">Image Awards voting</p>
      </div>
      <div className="bg-white p-3">
        <p className="text-[11px] font-semibold">Electroparts</p>
        <p className="mt-1 text-[10px] text-[#666]">Magento 1.9 → Magento 2</p>
        <div className="mt-3 h-2 bg-[#ececf1]">
          <div className="h-2 w-4/5 bg-[#ff2a2a]" />
        </div>
        <p className="mt-1 text-[10px]">Catalog migrated</p>
      </div>
    </div>
  );
}

function Store({ label }: { label: string }) {
  return (
    <div className="h-full bg-white p-3">
      <p className="text-[11px] font-semibold">{label}</p>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {["Catalog", "Checkout", "Theme"].map((item) => (
          <div key={item} className="border border-black/10 p-2">
            <div key={item} className="h-10 bg-[#f0f0f2]" />
            <p className="mt-1 text-[10px]">{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
