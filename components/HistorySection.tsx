import Link from "next/link";
import { Clock3, Crown, Landmark, ScrollText } from "lucide-react";
import { history } from "@/data/site-content";

const icons = [Clock3, Crown, Landmark];

export default function HistorySection() {
  return (
    <section
      id="history"
      className="section-wrap relative overflow-hidden bg-[linear-gradient(140deg,#f8f3ea_0%,#f3ece1_52%,#f8f3ea_100%)]"
    >
      <div className="pointer-events-none absolute -left-16 top-16 h-44 w-44 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 rounded-full bg-gold/20 blur-3xl" />

      <div className="container relative mx-auto px-5 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="section-kicker">Tarixiy qatlamlar</p>
            <h2 className="section-title">{history.title}</h2>
            <p className="section-copy">{history.description}</p>
          </div>
          <Link
            href="/history"
            className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-5 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
          >
            <ScrollText className="h-4 w-4" />
            Tarix sahifasi
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {history.cards.map((card, index) => {
            const Icon = icons[index] ?? Landmark;

            return (
              <Link href={`/history/${card.slug}`} key={card.slug} className="group block">
                <article className="app-card app-card-lift relative overflow-hidden p-7">
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/6" />
                  <div className="relative inline-flex rounded-xl bg-primary/10 p-3 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-playfair text-2xl text-dark">{card.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-dark/74">{card.description}</p>
                  <span className="mt-4 inline-flex text-sm font-semibold text-primary group-hover:underline">
                    Batafsil tarix
                  </span>
                </article>
              </Link>
            );
          })}
        </div>

        <blockquote className="mt-10 rounded-3xl border border-black/10 bg-dark p-7 text-white">
          <p className="font-playfair text-2xl leading-relaxed">"{history.quote}"</p>
        </blockquote>
      </div>
    </section>
  );
}
