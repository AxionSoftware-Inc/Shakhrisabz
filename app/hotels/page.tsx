import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Star } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { hotels } from "@/data/site-content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Mehmonxonalar",
  pathname: "/hotels",
  description:
    "Shahrisabz shahridagi mehmonxona va guesthouse variantlari, qulayliklar va narxlar bilan.",
});

export const revalidate = 3600;

export default function HotelsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <PageHeader
        title="Mehmonxonalar"
        subtitle="Byudjetdan premium toifagacha bo'lgan joylashuv variantlarini taqqoslang."
        image="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2200&auto=format&fit=crop"
        eyebrow="Stay"
      />

      <section className="section-wrap">
        <div className="container mx-auto px-5 lg:px-8">
          <div className="mb-8 flex flex-wrap gap-3">
            <span className="app-pill app-pill-dark">{hotels.length} joylashuv</span>
            <span className="app-pill app-pill-light">Boutique, city, eco</span>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {hotels.map((hotel) => (
              <Link
                href={`/hotels/${hotel.slug}`}
                key={hotel.slug}
                className="app-card app-card-lift group block h-full overflow-hidden"
              >
                <article className="h-full">
                  <div className="relative h-56">
                    <Image
                      src={hotel.images[0]}
                      alt={hotel.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-transparent" />
                    <p className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1 text-xs font-semibold text-primary">
                      {hotel.type}
                    </p>
                  </div>

                  <div className="p-6">
                    <h2 className="font-playfair text-2xl text-dark">{hotel.name}</h2>
                    <p className="mt-3 text-sm leading-7 text-dark/72">{hotel.summary}</p>

                    <div className="mt-5 grid gap-2 text-sm text-dark/72">
                      <p className="flex items-center gap-2">
                        <Star className="h-4 w-4 text-primary" />
                        {hotel.rating} / 5 ({hotel.stars} yulduz)
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        Markazgacha: {hotel.distanceToCenter}
                      </p>
                    </div>

                    <p className="mt-4 text-sm font-semibold text-primary">
                      {hotel.priceFrom} {hotel.currency} / kecha
                    </p>

                    <span className="mt-5 inline-flex text-sm font-semibold text-primary group-hover:underline">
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
