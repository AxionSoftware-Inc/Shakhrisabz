import Image from "next/image";
import Link from "next/link";
import { hotels } from "@/data/site-content";

export default function HotelShowcase() {
  return (
    <section className="section-wrap bg-white/85">
      <div className="container mx-auto px-5 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="section-kicker">Joylashuv xizmatlari</p>
            <h2 className="section-title">Tanlangan mehmonxonalar</h2>
            <p className="section-copy">
              Turli byudjet va sayohat formatlari uchun sinovdan o'tgan
              joylashuv variantlari.
            </p>
          </div>
          <Link href="/hotels" className="app-btn app-btn-outline">
            Barcha mehmonxonalar
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {hotels.slice(0, 3).map((hotel) => (
            <Link
              href={`/hotels/${hotel.slug}`}
              key={hotel.slug}
              className="app-card app-card-lift group block h-full overflow-hidden"
            >
              <article className="h-full">
                <div className="relative h-52">
                  <Image
                    src={hotel.images[0]}
                    alt={hotel.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>

                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary/70">
                    {hotel.type}
                  </p>
                  <h3 className="mt-2 font-playfair text-2xl text-dark">{hotel.name}</h3>
                  <p className="mt-3 text-sm text-dark/70">{hotel.summary}</p>
                  <p className="mt-4 text-sm font-semibold text-primary">
                    {hotel.priceFrom} {hotel.currency} / kecha
                  </p>
                  <span className="mt-5 inline-flex text-sm font-semibold text-primary group-hover:underline">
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
