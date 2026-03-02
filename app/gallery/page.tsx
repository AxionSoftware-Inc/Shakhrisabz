import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import { gallery } from "@/data/site-content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Galereya",
  pathname: "/gallery",
  description: "Shahrisabz turizm obyektlari, mehmonxonalar va infratuzilma loyihalari fotogalereyasi.",
});

export const revalidate = 3600;

const spans = [
  "md:col-span-2 md:row-span-2",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-2",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-2",
  "md:col-span-1",
];

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <PageHeader
        title="Fotogalereya"
        subtitle="Shahrisabzning tarixiy merosi, turizm infratuzilmasi va shahar muhitidan lavhalar."
        image="https://images.unsplash.com/photo-1542384701-c0e46e0eda04?q=80&w=2200&auto=format&fit=crop"
        eyebrow="Media"
      />

      <section className="section-wrap">
        <div className="container mx-auto px-5 lg:px-8">
          <div className="grid auto-rows-[210px] gap-4 md:grid-cols-3 xl:auto-rows-[240px]">
            {gallery.map((item, index) => (
              <figure
                key={`${item.src}-${index}`}
                className={`group relative overflow-hidden rounded-2xl border border-black/10 ${spans[index % spans.length]}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold/85">
                    {item.category}
                  </p>
                  <p className="mt-2 text-sm font-medium text-white">{item.alt}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
