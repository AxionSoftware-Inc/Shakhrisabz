import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock3, MapPin, Star } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { places } from "@/data/site-content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Turizm obyektlari",
  pathname: "/places",
  description:
    "Shahrisabzdagi tarixiy obidalar, ziyorat maskanlari va ekoturizm yo'nalishlari katalogi.",
});

export const revalidate = 3600;

export default function PlacesPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <PageHeader
        title="Turizm obyektlari"
        subtitle="Tarixiy obidalar, ziyoratgohlar va tabiat yo'nalishlari bo'yicha to'liq katalog."
        image="https://images.unsplash.com/photo-1542384701-c0e46e0eda04?q=80&w=2200&auto=format&fit=crop"
        eyebrow="Katalog"
      />

      <section className="section-wrap">
        <div className="container mx-auto px-5 lg:px-8">
          <div className="mb-8 flex flex-wrap gap-3">
            <span className="app-pill app-pill-dark">{places.length} obyekt</span>
            <span className="app-pill app-pill-light">Tarix, ziyorat, ekoturizm</span>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {places.map((place) => (
              <Link
                href={`/places/${place.slug}`}
                key={place.slug}
                className="app-card app-card-lift group block h-full overflow-hidden"
              >
                <article className="h-full">
                  <div className="relative h-60">
                    <Image
                      src={place.images[0]}
                      alt={place.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent" />
                    <p className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1 text-xs font-semibold text-primary">
                      {place.category}
                    </p>
                  </div>

                  <div className="p-6">
                    <h2 className="font-playfair text-2xl text-dark">{place.name}</h2>
                    <p className="mt-3 text-sm leading-7 text-dark/72">{place.shortDescription}</p>

                    <div className="mt-5 grid gap-2 text-sm text-dark/70">
                      <p className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        {place.location}
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock3 className="h-4 w-4 text-primary" />
                        Tashrif: {place.visitDuration}
                      </p>
                      <p className="flex items-center gap-2">
                        <Star className="h-4 w-4 text-primary" />
                        Reyting: {place.rating} / 5
                      </p>
                    </div>

                    <span className="mt-6 inline-flex text-sm font-semibold text-primary group-hover:underline">
                      Batafsil sahifa
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
