import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { about, hero } from "@/data/site-content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Biz haqimizda",
  pathname: "/about",
  description:
    "Shahrisabz turizm va infratuzilma portalining missiyasi, qadriyatlari va ishlash tamoyillari.",
});

export const revalidate = 3600;

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <PageHeader
        title={about.title}
        subtitle={about.subtitle}
        image={hero.backgroundImage}
        eyebrow="Portal konsepsiyasi"
      />

      <section className="section-wrap">
        <div className="container mx-auto grid gap-8 px-5 lg:grid-cols-2 lg:px-8">
          <article className="rounded-3xl border border-black/10 bg-white p-8 shadow-[0_30px_70px_-45px_rgba(6,24,42,0.7)]">
            <p className="section-kicker">Missiya</p>
            <h2 className="mt-2 font-playfair text-3xl text-dark">Nima uchun bu portal yaratildi?</h2>
            <p className="mt-5 leading-8 text-dark/75">{about.mission}</p>
          </article>

          <article className="rounded-3xl border border-black/10 bg-white p-8 shadow-[0_30px_70px_-45px_rgba(6,24,42,0.7)]">
            <p className="section-kicker">Vizyon</p>
            <h2 className="mt-2 font-playfair text-3xl text-dark">Rivojlanish yo'nalishi</h2>
            <p className="mt-5 leading-8 text-dark/75">{about.vision}</p>
          </article>
        </div>

        <div className="container mx-auto mt-8 px-5 lg:px-8">
          <div className="rounded-3xl border border-black/10 bg-[linear-gradient(120deg,#0b3049,#0f4c75)] p-8 text-white shadow-[0_32px_80px_-50px_rgba(4,23,40,0.9)]">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold/80">Qadriyatlar</p>
            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {about.values.map((value) => (
                <li key={value} className="rounded-2xl border border-white/20 bg-white/10 px-5 py-4 text-sm">
                  {value}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
