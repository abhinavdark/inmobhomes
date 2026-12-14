import Image from "next/image";
import Link from "next/link";
import type { ProjectDevelopment } from "@/types/real-estate";
import { InquiryForm } from "@/components/InquiryForm";
import { PropertyGallery } from "@/components/PropertyGallery";
import { CheckIcon, ChevronLeftIcon } from "@/components/Icons";

export function ProjectDetailView({
  project,
}: {
  project: ProjectDevelopment;
}) {
  return (
    <div className="pt-24 pb-20 sm:pt-28 sm:pb-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mb-6">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] uppercase text-[#554f52] hover:text-[#413040]"
          >
            <ChevronLeftIcon className="h-4 w-4" />
            <span>Volver a INMOB Projects</span>
          </Link>
        </div>

        {/* Hero Gallery */}
        <PropertyGallery
          images={[
            { url: project.heroImage, alt: project.heroAlt },
            ...project.gallery,
          ]}
          title={project.title}
        />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#44594e]">
              INMOB Projects · {project.location}
            </p>
            <h1 className="mt-2 font-display text-4xl font-medium text-[#413040] sm:text-5xl">
              {project.title}
            </h1>

            {/* Specs matrix */}
            <dl className="mt-8 grid grid-cols-2 gap-4 border-y border-[#413040]/12 py-6 sm:grid-cols-4">
              <div>
                <dt className="text-[11px] tracking-[0.14em] uppercase text-[#6c6368]">
                  Entrega
                </dt>
                <dd className="mt-1 font-display text-2xl font-medium text-[#1c1a1b]">
                  {project.delivery}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] tracking-[0.14em] uppercase text-[#6c6368]">
                  Estado
                </dt>
                <dd className="mt-1 font-display text-2xl font-medium text-[#1c1a1b]">
                  {project.status}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] tracking-[0.14em] uppercase text-[#6c6368]">
                  Promotora
                </dt>
                <dd className="mt-1 font-display text-2xl font-medium text-[#1c1a1b]">
                  {project.developer}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] tracking-[0.14em] uppercase text-[#6c6368]">
                  Parcela / Obra
                </dt>
                <dd className="mt-1 font-display text-xl font-medium text-[#1c1a1b]">
                  {project.plotSize} · {project.builtSize}
                </dd>
              </div>
            </dl>

            {/* El Proyecto */}
            <section className="py-8 border-b border-[#413040]/12">
              <h2 className="font-display text-2xl font-medium text-[#413040]">
                El Proyecto
              </h2>
              <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#1c1a1b]">
                {project.summary}
              </p>
              <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#554f52]">
                {project.description}
              </p>

              <ul className="mt-6 space-y-2.5">
                {project.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 text-sm text-[#1c1a1b]"
                  >
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#44594e]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Partners */}
            <section className="py-8">
              <h2 className="font-display text-2xl font-medium text-[#413040]">
                Partners
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {project.partners.map((partner) => (
                  <div
                    key={partner.name}
                    className="flex h-28 items-center justify-center border border-[#413040]/12 bg-white p-6"
                  >
                    <Image
                      src={partner.logoUrl}
                      alt={partner.alt}
                      width={180}
                      height={64}
                      className="max-h-14 w-auto object-contain"
                    />
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-24 border border-[#413040]/14 bg-[#f0eeeb] p-6 sm:p-8">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#44594e]">
                INMOB Projects
              </p>
              <h2 className="mt-2 font-display text-2xl font-medium text-[#413040]">
                Ampliar información
              </h2>
              <p className="mt-2 text-sm text-[#554f52]">
                Solicita memoria de calidades, planos arquitectónicos y dossier
                comercial de {project.title}.
              </p>
              <div className="mt-6">
                <InquiryForm
                  mode="project"
                  contextTitle={`Dossier Proyecto ${project.title} — INMOB Projects`}
                  defaultMessage={`Hola, deseo recibir el dossier comercial, planos y memoria de calidades de ${project.title} en Las Lomas.`}
                  submitLabel="Solicitar dossier"
                />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
