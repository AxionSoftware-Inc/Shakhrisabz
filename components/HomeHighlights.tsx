import Link from "next/link";
import { homeHighlights } from "@/data/site-content";

export default function HomeHighlights() {
  return (
    <section className="section-wrap relative overflow-hidden bg-white/85">
      <div className="pointer-events-none absolute left-0 top-0 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-48 w-48 rounded-full bg-gold/20 blur-3xl" />

      <div className="container relative mx-auto px-5 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="section-kicker">Nega bu portal?</p>
            <h2 className="section-title">Sayyoh va investor uchun yagona manba</h2>
          </div>
          <Link href="/history" className="app-btn app-btn-outline">
            Tarixni ko'rish
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {homeHighlights.map((item, idx) => (
            <article
              key={item.title}
              className="app-card app-card-lift group relative overflow-hidden p-6"
            >
              <span className="absolute -right-2 top-2 font-playfair text-6xl text-primary/8">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-semibold text-dark">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-dark/72">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
