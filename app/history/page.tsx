import type { Metadata } from "next";
import Link from "next/link";
import { Landmark, NotebookPen, ScrollText } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import PageHeader from "@/components/PageHeader";
import { history, site } from "@/data/site-content";
import { buildMetadata, toAbsoluteUrl } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Shahrisabz tarixi",
  pathname: "/history",
  description:
    "Qadimgi Keshdan UNESCO merosigacha bo'lgan Shahrisabz tarixining asosiy davrlari va yodgorliklari.",
  image: history.heroImage,
  keywords: ["Shahrisabz tarixi", "Kesh", "UNESCO"],
});

export const revalidate = 3600;

export default function HistoryPage() {
  const historyLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Shahrisabz tarixi",
    description: history.subtitle,
    image: history.heroImage,
    inLanguage: "uz",
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: site.domain,
    },
    mainEntityOfPage: toAbsoluteUrl("/history"),
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <JsonLd data={historyLd} />

      <PageHeader
        title="Shahrisabz tarixi"
        subtitle={history.subtitle}
        image={history.heroImage}
        eyebrow="Meros"
      />

      <section className="section-wrap">
        <div className="container mx-auto px-5 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <article className="app-card p-8 lg:col-span-2">
              <p className="section-kicker">Tarixiy yo'l</p>
              <h2 className="mt-2 font-playfair text-4xl text-dark">Davrlar bo'yicha timeline</h2>

              <ol className="mt-8 space-y-5">
                {history.timeline.map((item) => (
                  <li
                    key={`${item.period}-${item.title}`}
                    className="rounded-2xl border border-black/10 bg-[#f7f2ea] p-5"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.17em] text-primary/70">
                      {item.period}
                    </p>
                    <h3 className="mt-2 font-playfair text-2xl text-dark">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-dark/74">{item.description}</p>
                  </li>
                ))}
              </ol>
            </article>

            <aside className="space-y-6">
              <article className="rounded-3xl border border-black/10 bg-[linear-gradient(135deg,#0a2d45,#0f4c75)] p-7 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.17em] text-gold/85">Iqtibos</p>
                <p className="mt-4 font-playfair text-2xl leading-relaxed">"{history.quote}"</p>
              </article>

              <article className="app-card p-7">
                <h3 className="flex items-center gap-2 font-playfair text-2xl text-dark">
                  <Landmark className="h-5 w-5 text-primary" />
                  Asosiy yodgorliklar
                </h3>
                <ul className="mt-5 space-y-3">
                  {history.monuments.map((monument) => (
                    <li key={monument.name} className="rounded-xl border border-black/10 bg-[#f8f4ed] p-4">
                      <p className="font-semibold text-dark">{monument.name}</p>
                      <p className="mt-1 text-sm text-dark/72">{monument.fact}</p>
                    </li>
                  ))}
                </ul>
              </article>
            </aside>
          </div>

          <div className="mt-10">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <h3 className="font-playfair text-3xl text-dark">Tarixiy mavzular bo'yicha batafsil</h3>
              <span className="app-pill app-pill-light">slug detail sahifalar</span>
            </div>

            <div className="mt-5 grid gap-6 md:grid-cols-3">
              {history.cards.map((card) => (
                <Link
                  key={card.slug}
                  href={`/history/${card.slug}`}
                  className="app-card app-card-lift group block p-6"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary/70">
                    {card.period}
                  </p>
                  <h4 className="mt-2 font-playfair text-2xl text-dark">{card.title}</h4>
                  <p className="mt-3 text-sm leading-7 text-dark/72">{card.description}</p>
                  <span className="mt-4 inline-flex text-sm font-semibold text-primary group-hover:underline">
                    Detail sahifa
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <article className="app-card p-6">
              <p className="inline-flex rounded-lg bg-primary/10 p-2 text-primary">
                <ScrollText className="h-5 w-5" />
              </p>
              <h3 className="mt-4 text-lg font-semibold text-dark">Manbalar bilan ishlash</h3>
              <p className="mt-2 text-sm leading-7 text-dark/72">
                Tarixiy kontent bo'limlari rasmiy ma'lumotlar bazasi va ochiq
                manbalar asosida bosqichma-bosqich yangilanadi.
              </p>
            </article>

            <article className="app-card p-6">
              <p className="inline-flex rounded-lg bg-primary/10 p-2 text-primary">
                <NotebookPen className="h-5 w-5" />
              </p>
              <h3 className="mt-4 text-lg font-semibold text-dark">Ekskursiya skriptlari</h3>
              <p className="mt-2 text-sm leading-7 text-dark/72">
                Tarix sahifasi gidlar va ta'lim markazlari uchun qisqa formatdagi
                tayyor ma'lumot bloklarini ham taqdim etadi.
              </p>
            </article>

            <article className="app-card p-6">
              <p className="inline-flex rounded-lg bg-primary/10 p-2 text-primary">
                <Landmark className="h-5 w-5" />
              </p>
              <h3 className="mt-4 text-lg font-semibold text-dark">Meros monitoringi</h3>
              <p className="mt-2 text-sm leading-7 text-dark/72">
                Restavratsiya va himoya ishlari bo'yicha ko'rsatkichlarni alohida
                dashboard bilan bog'lash uchun tayyor strukturaga ega.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
