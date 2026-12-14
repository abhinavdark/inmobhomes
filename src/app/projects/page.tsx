import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PROJECTS, SITE_CONFIG } from "@/data/site";
import { ArrowRightIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "INMOB Projects",
  description:
    "Una selección de proyectos residenciales en desarrollo comercializados por INMOB en Las Lomas, Boadilla del Monte: Villa Mena y Villa Izalco.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <section className="relative flex min-h-[52svh] items-end overflow-hidden bg-[#1c1a1b] pt-28 pb-14">
        <Image
          src={SITE_CONFIG.heroImages.projectsHero}
          alt={SITE_CONFIG.heroImages.projectsHeroAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1c1a1b]/85 via-[#2e202d]/45 to-[#1c1a1b]/35"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 text-white">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#e8e4dc]">
            Obra nueva seleccionada
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium sm:text-5xl">
            INMOB PROJECTS
          </h1>
          <p className="mt-4 max-w-xl text-base text-[#e8e4dc]">
            Una selección de proyectos residenciales en desarrollo
            comercializados por INMOB.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] space-y-16 px-4 sm:px-6 lg:px-10">
          {PROJECTS.map((project) => (
            <article
              key={project.slug}
              className="grid grid-cols-1 gap-8 border border-[#413040]/14 bg-[#f0eeeb]/45 lg:grid-cols-12"
            >
              <Link
                href={`/${project.slug}`}
                className="group relative aspect-[16/10] w-full overflow-hidden bg-[#2e202d] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]"
              >
                <Image
                  src={project.heroImage}
                  alt={project.heroAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </Link>

              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
                <div>
                  <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#44594e]">
                    {project.location}
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-medium text-[#413040] sm:text-4xl">
                    {project.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#554f52] sm:text-base">
                    {project.summary}
                  </p>

                  <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[#413040]/12 pt-5 text-sm">
                    <div>
                      <dt className="text-[11px] tracking-[0.14em] uppercase text-[#6c6368]">
                        Entrega
                      </dt>
                      <dd className="mt-1 font-medium text-[#1c1a1b]">
                        {project.delivery}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] tracking-[0.14em] uppercase text-[#6c6368]">
                        Estado
                      </dt>
                      <dd className="mt-1 font-medium text-[#1c1a1b]">
                        {project.status}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] tracking-[0.14em] uppercase text-[#6c6368]">
                        Parcela
                      </dt>
                      <dd className="mt-1 font-medium text-[#1c1a1b]">
                        {project.plotSize}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] tracking-[0.14em] uppercase text-[#6c6368]">
                        Construidos
                      </dt>
                      <dd className="mt-1 font-medium text-[#1c1a1b]">
                        {project.builtSize}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-8">
                  <Link
                    href={`/${project.slug}`}
                    className="inline-flex items-center gap-2 bg-[#413040] px-6 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-white transition-colors hover:bg-[#2e202d]"
                  >
                    <span>Ver Proyecto</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
