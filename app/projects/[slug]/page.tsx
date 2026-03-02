import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Landmark, MapPin } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import PageHeader from "@/components/PageHeader";
import { getProjectBySlug, projects } from "@/data/site-content";
import { buildMetadata, toAbsoluteUrl } from "@/lib/seo";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const revalidate = 3600;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return buildMetadata({
      title: "Loyiha topilmadi",
      pathname: "/projects",
    });
  }

  return buildMetadata({
    title: project.name,
    description: project.summary,
    pathname: `/projects/${project.slug}`,
    image: project.images[0],
    keywords: [project.sector, project.status, "infrastructure"],
  });
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = projects
    .filter((item) => item.slug !== project.slug)
    .slice(0, 3);

  const projectLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.description,
    image: project.images,
    url: toAbsoluteUrl(`/projects/${project.slug}`),
    locationCreated: project.location,
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <JsonLd data={projectLd} />

      <PageHeader
        title={project.name}
        subtitle={project.summary}
        image={project.images[0]}
        eyebrow={project.status}
      />

      <section className="section-wrap">
        <div className="container mx-auto px-5 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Loyihalar ro'yxatiga qaytish
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            <article className="lg:col-span-2">
              <div className="rounded-3xl border border-black/10 bg-white p-8">
                <h2 className="font-playfair text-3xl text-dark">Loyiha tavsifi</h2>
                <p className="mt-5 leading-8 text-dark/76">{project.description}</p>

                <h3 className="mt-8 text-sm font-semibold uppercase tracking-[0.17em] text-primary/70">
                  Asosiy komponentlar
                </h3>
                <ul className="mt-4 grid gap-3 md:grid-cols-2">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="rounded-xl border border-black/10 bg-[#f6f2eb] px-4 py-3 text-sm text-dark/74"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>

                <h3 className="mt-8 text-sm font-semibold uppercase tracking-[0.17em] text-primary/70">
                  Kutilayotgan ta'sir
                </h3>
                <ul className="mt-4 space-y-3">
                  {project.impact.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl border border-black/10 bg-[#f7f3ec] px-4 py-3 text-sm text-dark/74"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {project.images.map((image) => (
                  <div key={image} className="relative h-56 overflow-hidden rounded-2xl border border-black/10">
                    <Image src={image} alt={project.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
                  </div>
                ))}
              </div>
            </article>

            <aside className="rounded-3xl border border-black/10 bg-white p-7">
              <h3 className="font-playfair text-2xl text-dark">Loyiha kartasi</h3>
              <ul className="mt-5 space-y-4 text-sm text-dark/75">
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  {project.location}
                </li>
                <li className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-primary" />
                  {project.timeline}
                </li>
                <li className="flex items-center gap-2">
                  <Landmark className="h-4 w-4 text-primary" />
                  {project.budget}
                </li>
              </ul>

              <div className="mt-6 rounded-2xl border border-black/10 bg-[#f7f3ec] p-4 text-sm text-dark/74">
                Sektor: {project.sector}
              </div>

              <span className="mt-6 inline-flex rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold text-primary">
                Holati: {project.status}
              </span>
            </aside>
          </div>

          <div className="mt-14">
            <div className="mb-6 flex items-end justify-between">
              <h3 className="font-playfair text-3xl text-dark">Boshqa loyihalar</h3>
              <Link href="/projects" className="text-sm font-semibold text-primary hover:underline">
                Barchasi
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {relatedProjects.map((item) => (
                <Link
                  href={`/projects/${item.slug}`}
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
