import Link from "next/link";
import { projects } from "@/data/site-content";

export default function ProjectShowcase() {
  return (
    <section className="section-wrap bg-[linear-gradient(180deg,#08263c_0%,#0c344f_100%)] text-white">
      <div className="container mx-auto px-5 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="section-kicker text-gold/85">Infratuzilma</p>
            <h2 className="section-title text-white">Shaharning yirik loyihalari</h2>
            <p className="section-copy text-white/78">
              Turizm infratuzilmasini modernizatsiya qilishga qaratilgan ustuvor
              loyihalar holati va kutilayotgan ta'siri.
            </p>
          </div>
          <Link href="/projects" className="app-btn app-btn-light">
            Loyihalar katalogi
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.slice(0, 3).map((project) => (
            <Link
              href={`/projects/${project.slug}`}
              key={project.slug}
              className="group block rounded-2xl border border-white/16 bg-white/6 p-6 backdrop-blur transition-transform duration-300 hover:-translate-y-1"
            >
              <article>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold/90">
                  {project.status}
                </p>
                <h3 className="mt-3 font-playfair text-2xl text-white">{project.name}</h3>
                <p className="mt-3 text-sm leading-7 text-white/80">{project.summary}</p>
                <div className="mt-5 grid gap-2 text-xs text-white/72">
                  <p>Sektor: {project.sector}</p>
                  <p>Muddat: {project.timeline}</p>
                  <p>Byudjet: {project.budget}</p>
                </div>
                <span className="mt-5 inline-flex text-sm font-semibold text-gold group-hover:underline">
                  Batafsil
                </span>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
