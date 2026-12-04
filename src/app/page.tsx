import type { Metadata } from "next";
import { HomeView } from "@/components/HomeView";
import { site } from "@/data/site";

export const metadata: Metadata = {
  alternates: { canonical: site.url },
};

export default function Page() {
  return <HomeView />;
}
