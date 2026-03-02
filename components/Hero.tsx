import Image from "next/image";
import Link from "next/link";
import { hero, stats } from "@/data/site-content";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden pb-20 pt-36 md:pb-24 md:pt-44">
      <Image
        src={hero.backgroundImage}
        alt="Shahrisabz skyline"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      <div className="hero-overlay absolute inset-0" />
      <div className="hero-glow-left" />
      <div className="hero-glow-right" />

      <div className="container relative z-10 mx-auto px-5 lg:px-8">
        <div className="grid items-end gap-10 lg:grid-cols-[1.12fr_0.88fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold/90 md:text-sm">
              {hero.eyebrow}
            </p>
            <h1 className="mt-4 max-w-4xl font-playfair text-4xl font-semibold leading-tight text-white md:text-7xl">
              {hero.title}
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-8 text-white/90 md:text-xl">
              {hero.description}
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link href={hero.primaryCta.href} className="app-btn app-btn-gold">
                {hero.primaryCta.label}
              </Link>
              <Link href={hero.secondaryCta.href} className="app-btn app-btn-light">
                {hero.secondaryCta.label}
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-white/22 bg-white/10 p-6 backdrop-blur-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/75">
              Real ko'rsatkichlar
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {stats.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/15 bg-white/8 p-4"
                >
                  <p className="text-2xl font-bold text-white">{item.value}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-white/72">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
