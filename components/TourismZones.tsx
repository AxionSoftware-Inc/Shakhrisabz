import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { places } from "@/data/site-content";

export default function TourismZones() {
  const featuredPlaces = places.slice(0, 3);

  return (
    <section
      id="zones"
      className="section-wrap bg-[linear-gradient(180deg,#f4eee5_0%,#efe8dd_100%)]"
    >
      <div className="container mx-auto px-5 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="section-kicker">Turizm obyektlari</p>
            <h2 className="section-title">Asosiy sayohat yo'nalishlari</h2>
            <p className="section-copy">
              Shahar markazidan tog'li yo'nalishlargacha bo'lgan eng talabgir
              joylar bir sahifada jamlandi.
            </p>
          </div>
          <Link href="/places" className="app-btn app-btn-outline">
            Barcha obyektlar
            <span aria-hidden>&rarr;</span>
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredPlaces.map((place) => (
            <Link
              href={`/places/${place.slug}`}
              key={place.slug}
              className="app-card app-card-lift group block h-full overflow-hidden"
            >
              <article className="h-full">
                <div className="relative h-56">
                  <Image
                    src={place.images[0]}
                    alt={place.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />
                  <p className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary">
                    {place.category}
                  </p>
                </div>

                <div className="p-6">
                  <h3 className="font-playfair text-2xl font-semibold text-dark">{place.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-dark/70">{place.shortDescription}</p>
                  <div className="mt-4 flex items-center gap-2 text-sm text-dark/70">
                    <MapPin className="h-4 w-4 text-primary" />
                    {place.location}
                  </div>
                  <span className="mt-6 inline-flex items-center text-sm font-semibold text-primary group-hover:underline">
                    Batafsil
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
