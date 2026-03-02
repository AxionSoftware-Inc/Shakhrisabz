import type { Metadata } from "next";
import Hero from "@/components/Hero";
import HistorySection from "@/components/HistorySection";
import HomeHighlights from "@/components/HomeHighlights";
import HotelShowcase from "@/components/HotelShowcase";
import JsonLd from "@/components/JsonLd";
import ProjectShowcase from "@/components/ProjectShowcase";
import TourismZones from "@/components/TourismZones";
import { site } from "@/data/site-content";
import { buildMetadata, toAbsoluteUrl } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Bosh sahifa",
  pathname: "/",
});

export const revalidate = 3600;

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.domain,
    description: site.description,
    inLanguage: "uz",
    potentialAction: {
      "@type": "SearchAction",
      target: `${toAbsoluteUrl("/")}?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <JsonLd data={structuredData} />
      <Hero />
      <HomeHighlights />
      <HistorySection />
      <TourismZones />
      <HotelShowcase />
      <ProjectShowcase />
    </main>
  );
}
