import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock3, Landmark } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import PageHeader from "@/components/PageHeader";
import { getHistoryCardBySlug, history, site } from "@/data/site-content";
import { buildMetadata, toAbsoluteUrl } from "@/lib/seo";

interface HistoryDetailPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const revalidate = 3600;

export function generateStaticParams() {
  return history.cards.map((card) => ({ slug: card.slug }));
}

export async function generateMetadata({ params }: HistoryDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = getHistoryCardBySlug(slug);

  if (!story) {
    return buildMetadata({ title: "Tarix bo'limi topilmadi", pathname: "/history" });
  }

  return buildMetadata({
    title: `${story.title} tarixi`,
    description: story.description,
    pathname: `/history/${story.slug}`,
    image: story.image,
    keywords: ["Shahrisabz tarixi", story.title, story.period],
  });
}

export default async function HistoryDetailPage({ params }: HistoryDetailPageProps) {
  const { slug } = await params;
  const story = getHistoryCardBySlug(slug);

  if (!story) {
    notFound();
  }

  const relatedStories = history.cards.filter((item) => item.slug !== story.slug);

  const historyLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: story.title,
    description: story.longDescription,
    image: story.image,
    inLanguage: "uz",
    dateModified: new Date().toISOString().slice(0, 10),
    author: {
      "@type": "Organization",
      name: site.name,
      url: site.domain,
    },
    mainEntityOfPage: toAbsoluteUrl(`/history/${story.slug}`),
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <JsonLd data={historyLd} />

      <PageHeader
        title={story.title}
        subtitle={story.description}
        image={story.image}
        eyebrow={`Tarix • ${story.period}`}
      />

      <section className="section-wrap">
        <div className="container mx-auto px-5 lg:px-8">
          <Link href="/history" className="app-btn app-btn-outline">
            <ArrowLeft className="h-4 w-4" />
            Tarix sahifasiga qaytish
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            <article className="app-card p-8 lg:col-span-2">
              <p className="section-kicker">Tarixiy sharh</p>
              <h2 className="mt-2 font-playfair text-4xl text-dark">{story.title}</h2>
              <p className="mt-5 leading-8 text-dark/76">{story.longDescription}</p>

              <h3 className="mt-8 text-sm font-semibold uppercase tracking-[0.15em] text-primary/70">
                Asosiy jihatlar
              </h3>
              <ul className="mt-4 grid gap-3 md:grid-cols-2">
                {story.highlights.map((point) => (
                  <li
                    key={point}
                    className="rounded-xl border border-black/10 bg-[#f7f2ea] px-4 py-3 text-sm text-dark/75"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </article>

            <aside className="space-y-6">
              <article className="app-card p-7">
                <h3 className="flex items-center gap-2 font-playfair text-2xl text-dark">
                  <Clock3 className="h-5 w-5 text-primary" />
                  Tarixiy davr
                </h3>
                <p className="mt-3 text-sm font-semibold text-primary">{story.period}</p>
                <p className="mt-3 text-sm leading-7 text-dark/74">
                  Ushbu davr bo'yicha tadqiqotlar va ekskursiya materiallari
                  bosqichma-bosqich kengaytirib boriladi.
                </p>
              </article>

              <article className="app-card p-7">
                <h3 className="flex items-center gap-2 font-playfair text-2xl text-dark">
                  <Landmark className="h-5 w-5 text-primary" />
                  Bog'liq yodgorliklar
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-dark/74">
                  {history.monuments.slice(0, 3).map((item) => (
                    <li key={item.name} className="rounded-lg border border-black/10 bg-[#f8f4ed] px-3 py-2">
                      {item.name}
                    </li>
                  ))}
                </ul>
              </article>
            </aside>
          </div>

          <div className="mt-10">
            <h3 className="font-playfair text-3xl text-dark">Boshqa tarixiy mavzular</h3>
            <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {relatedStories.map((item) => (
                <Link
                  key={item.slug}
                  href={`/history/${item.slug}`}
                  className="app-card app-card-lift group block overflow-hidden"
                >
                  <article>
                    <div className="relative h-44">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary/70">
                        {item.period}
                      </p>
                      <h4 className="mt-2 font-semibold text-dark">{item.title}</h4>
                      <p className="mt-2 text-sm text-dark/72">{item.description}</p>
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
