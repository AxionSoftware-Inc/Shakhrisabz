import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock3, MapPin, Star } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import PageHeader from "@/components/PageHeader";
import { getPlaceBySlug, places } from "@/data/site-content";
import { buildMetadata, toAbsoluteUrl } from "@/lib/seo";

interface PlacePageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const revalidate = 3600;

export function generateStaticParams() {
  return places.map((place) => ({ slug: place.slug }));
}

export async function generateMetadata({ params }: PlacePageProps): Promise<Metadata> {
  const { slug } = await params;
  const place = getPlaceBySlug(slug);

  if (!place) {
    return buildMetadata({
      title: "Obyekt topilmadi",
      pathname: "/places",
    });
  }

  return buildMetadata({
    title: place.name,
    description: place.shortDescription,
    pathname: `/places/${place.slug}`,
    image: place.images[0],
    keywords: [place.category, place.location],
  });
}

export default async function PlaceDetailPage({ params }: PlacePageProps) {
  const { slug } = await params;
  const place = getPlaceBySlug(slug);

  if (!place) {
    notFound();
  }

  const relatedPlaces = places
    .filter((item) => item.slug !== place.slug)
    .slice(0, 3);

  const placeLd = {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: place.name,
    description: place.longDescription,
    image: place.images,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Shahrisabz",
      addressRegion: "Qashqadaryo",
      addressCountry: "UZ",
    },
    url: toAbsoluteUrl(`/places/${place.slug}`),
    touristType: place.category,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: place.rating,
      bestRating: 5,
      worstRating: 1,
      ratingCount: 120,
    },
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <JsonLd data={placeLd} />

      <PageHeader
        title={place.name}
        subtitle={place.shortDescription}
        image={place.images[0]}
        eyebrow={place.category}
      />

      <section className="section-wrap">
        <div className="container mx-auto px-5 lg:px-8">
          <Link
            href="/places"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Barcha obyektlarga qaytish
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            <article className="lg:col-span-2">
              <div className="rounded-3xl border border-black/10 bg-white p-8">
                <h2 className="font-playfair text-3xl text-dark">{place.name} haqida</h2>
                <p className="mt-5 leading-8 text-dark/76">{place.longDescription}</p>

                <h3 className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-primary/70">
                  Asosiy jihatlar
                </h3>
                <ul className="mt-4 grid gap-3 md:grid-cols-2">
                  {place.highlights.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl border border-black/10 bg-[#f6f2eb] px-4 py-3 text-sm text-dark/75"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {place.images.slice(1).map((image) => (
                  <div key={image} className="relative h-56 overflow-hidden rounded-2xl border border-black/10">
                    <Image src={image} alt={place.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
                  </div>
                ))}
              </div>
            </article>

            <aside className="rounded-3xl border border-black/10 bg-white p-7">
              <h3 className="font-playfair text-2xl text-dark">Sayyoh uchun ma'lumot</h3>
              <ul className="mt-5 space-y-4 text-sm text-dark/75">
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  {place.location}
                </li>
                <li className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-primary" />
                  Qurilgan davr: {place.buildYear}
                </li>
                <li className="flex items-center gap-2">
                  <Clock3 className="h-4 w-4 text-primary" />
                  Tavsiya etilgan davomiylik: {place.visitDuration}
                </li>
                <li className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-primary" />
                  Reyting: {place.rating} / 5
                </li>
              </ul>

              <div className="mt-6 rounded-2xl border border-black/10 bg-[#f7f3ec] p-4 text-sm text-dark/75">
                Eng yaxshi mavsum: {place.bestSeason}
              </div>

              <a
                className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-secondary"
                href={place.mapUrl}
                target="_blank"
                rel="noreferrer"
              >
                Xaritada ochish
              </a>
            </aside>
          </div>

          <div className="mt-14">
            <div className="mb-6 flex items-end justify-between">
              <h3 className="font-playfair text-3xl text-dark">O'xshash obyektlar</h3>
              <Link href="/places" className="text-sm font-semibold text-primary hover:underline">
                Katalogga o'tish
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {relatedPlaces.map((item) => (
                <Link
                  href={`/places/${item.slug}`}
                  key={item.slug}
                  className="group block overflow-hidden rounded-2xl border border-black/10 bg-white transition-transform duration-300 hover:-translate-y-1"
                >
                  <article>
                    <div className="relative h-44">
                      <Image src={item.images[0]} alt={item.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 1024px) 100vw, 33vw" />
                    </div>
                    <div className="p-5">
                      <h4 className="font-semibold text-dark">{item.name}</h4>
                      <p className="mt-2 text-sm text-dark/70">{item.shortDescription}</p>
                      <span className="mt-3 inline-flex text-sm font-semibold text-primary group-hover:underline">
                        Batafsil
                      </span>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
