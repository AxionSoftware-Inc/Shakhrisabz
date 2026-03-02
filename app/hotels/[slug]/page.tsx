import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Phone, Star, Wallet } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import PageHeader from "@/components/PageHeader";
import { getHotelBySlug, hotels } from "@/data/site-content";
import { buildMetadata, toAbsoluteUrl } from "@/lib/seo";

interface HotelPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const revalidate = 3600;

export function generateStaticParams() {
  return hotels.map((hotel) => ({ slug: hotel.slug }));
}

export async function generateMetadata({ params }: HotelPageProps): Promise<Metadata> {
  const { slug } = await params;
  const hotel = getHotelBySlug(slug);

  if (!hotel) {
    return buildMetadata({
      title: "Mehmonxona topilmadi",
      pathname: "/hotels",
    });
  }

  return buildMetadata({
    title: hotel.name,
    description: hotel.summary,
    pathname: `/hotels/${hotel.slug}`,
    image: hotel.images[0],
    keywords: [hotel.type, "hotel", "Shahrisabz"],
  });
}

export default async function HotelDetailPage({ params }: HotelPageProps) {
  const { slug } = await params;
  const hotel = getHotelBySlug(slug);

  if (!hotel) {
    notFound();
  }

  const relatedHotels = hotels.filter((item) => item.slug !== hotel.slug).slice(0, 3);

  const hotelLd = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: hotel.name,
    description: hotel.description,
    url: toAbsoluteUrl(`/hotels/${hotel.slug}`),
    image: hotel.images,
    address: {
      "@type": "PostalAddress",
      streetAddress: hotel.address,
      addressLocality: "Shahrisabz",
      addressRegion: "Qashqadaryo",
      addressCountry: "UZ",
    },
    telephone: hotel.phone,
    starRating: {
      "@type": "Rating",
      ratingValue: hotel.stars,
      bestRating: 5,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: hotel.rating,
      bestRating: 5,
      worstRating: 1,
      ratingCount: 90,
    },
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <JsonLd data={hotelLd} />

      <PageHeader
        title={hotel.name}
        subtitle={hotel.summary}
        image={hotel.images[0]}
        eyebrow={hotel.type}
      />

      <section className="section-wrap">
        <div className="container mx-auto px-5 lg:px-8">
          <Link
            href="/hotels"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Mehmonxonalar ro'yxatiga qaytish
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            <article className="lg:col-span-2">
              <div className="rounded-3xl border border-black/10 bg-white p-8">
                <h2 className="font-playfair text-3xl text-dark">Mehmonxona haqida</h2>
                <p className="mt-5 leading-8 text-dark/75">{hotel.description}</p>

                <h3 className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-primary/70">
                  Qulayliklar
                </h3>
                <ul className="mt-4 grid gap-3 md:grid-cols-2">
                  {hotel.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="rounded-xl border border-black/10 bg-[#f6f2eb] px-4 py-3 text-sm text-dark/74"
                    >
                      {amenity}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {hotel.images.slice(1).map((image) => (
                  <div key={image} className="relative h-56 overflow-hidden rounded-2xl border border-black/10">
                    <Image src={image} alt={hotel.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
                  </div>
                ))}
              </div>
            </article>

            <aside className="rounded-3xl border border-black/10 bg-white p-7">
              <h3 className="font-playfair text-2xl text-dark">Band qilish ma'lumoti</h3>
              <ul className="mt-5 space-y-4 text-sm text-dark/75">
                <li className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-primary" />
                  {hotel.rating} / 5 (kategoriya: {hotel.stars} yulduz)
                </li>
                <li className="flex items-center gap-2">
                  <Wallet className="h-4 w-4 text-primary" />
                  {hotel.priceFrom} {hotel.currency} / kecha
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  {hotel.address}
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-primary" />
                  <a href={`tel:${hotel.phone}`} className="hover:text-primary">
                    {hotel.phone}
                  </a>
                </li>
              </ul>

              <div className="mt-6 rounded-2xl border border-black/10 bg-[#f7f3ec] p-4 text-sm text-dark/74">
                Markazgacha masofa: {hotel.distanceToCenter}
              </div>

              <a
                className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-secondary"
                href={hotel.mapUrl}
                target="_blank"
                rel="noreferrer"
              >
                Xaritada ko'rish
              </a>
            </aside>
          </div>

          <div className="mt-14">
            <div className="mb-6 flex items-end justify-between">
              <h3 className="font-playfair text-3xl text-dark">Boshqa variantlar</h3>
              <Link href="/hotels" className="text-sm font-semibold text-primary hover:underline">
                Barchasi
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {relatedHotels.map((item) => (
                <Link
                  href={`/hotels/${item.slug}`}
                  key={item.slug}
                  className="group block overflow-hidden rounded-2xl border border-black/10 bg-white transition-transform duration-300 hover:-translate-y-1"
                >
                  <article>
                    <div className="relative h-44">
                      <Image src={item.images[0]} alt={item.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 1024px) 100vw, 33vw" />
                    </div>
                    <div className="p-5">
                      <h4 className="font-semibold text-dark">{item.name}</h4>
                      <p className="mt-2 text-sm text-dark/70">{item.summary}</p>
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
