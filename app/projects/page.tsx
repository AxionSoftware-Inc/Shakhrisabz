import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Landmark, MapPin } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { projects } from "@/data/site-content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Yirik loyihalar",
  pathname: "/projects",
  description:
    "Shahrisabz shahrida amalga oshirilayotgan turizm va infratuzilma loyihalari bo'yicha to'liq ma'lumot.",
});

export const revalidate = 3600;

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <PageHeader
        title="Yirik infratuzilma loyihalari"
        subtitle="Turizm, transport, ekologiya va raqamli boshqaruv yo'nalishlaridagi ustuvor loyihalar."
        image="https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=2200&auto=format&fit=crop"
        eyebrow="Development"
      />

      <section className="section-wrap">
        <div className="container mx-auto px-5 lg:px-8">
          <div className="mb-8 flex flex-wrap gap-3">
            <span className="app-pill app-pill-dark">{projects.length} loyiha</span>
            <span className="app-pill app-pill-light">Urban, transport, ekologiya, digital</span>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {projects.map((project) => (
              <Link
                href={`/projects/${project.slug}`}
                key={project.slug}
                className="app-card app-card-lift group block overflow-hidden"
              >
                <article>
                  <div className="relative h-56">
                    <Image
                      src={project.images[0]}
                      alt={project.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-primary">
                      {project.status}
                    </span>
                  </div>

                  <div className="p-7">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                        {project.sector}
                      </span>
                    </div>

                    <h2 className="mt-5 font-playfair text-3xl text-dark">{project.name}</h2>
                    <p className="mt-4 text-sm leading-7 text-dark/74">{project.summary}</p>

                    <div className="mt-6 grid gap-2 text-sm text-dark/74">
                      <p className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        {project.location}
                      </p>
                      <p className="flex items-center gap-2">
                        <CalendarDays className="h-4 w-4 text-primary" />
                        Muddat: {project.timeline}
                      </p>
                      <p className="flex items-center gap-2">
                        <Landmark className="h-4 w-4 text-primary" />
                        Byudjet: {project.budget}
                      </p>
                    </div>

                    <span className="mt-6 inline-flex text-sm font-semibold text-primary group-hover:underline">
                      Batafsil sahifa
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
