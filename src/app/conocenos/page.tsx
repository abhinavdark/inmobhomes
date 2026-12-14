import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { COMPANY_VALUES, SITE_CONFIG, TEAM_MEMBERS } from "@/data/site";
import { InquiryForm } from "@/components/InquiryForm";
import { ArrowRightIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Conócenos",
  description:
    "INMOB es una plataforma de representación inmobiliaria centrada en la selección y comercialización de propiedades residenciales con criterio. Conoce a nuestro equipo.",
  alternates: { canonical: "/conocenos" },
};

export default function ConocenosPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[54svh] items-end overflow-hidden bg-[#1c1a1b] pt-28 pb-14">
        <Image
          src={SITE_CONFIG.heroImages.buyerBanner}
          alt={SITE_CONFIG.heroImages.buyerBannerAlt}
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
            Acerca de INMOB
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-medium leading-tight sm:text-5xl">
            Pasión por marcar la diferencia
          </h1>
          <p className="mt-4 max-w-xl text-base text-[#e8e4dc]">
            Conoce a nuestro equipo y la visión curatorial con la que operamos.
          </p>
        </div>
      </section>

      {/* Intro + Vision / Mission / Values */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-display text-2xl font-normal leading-snug text-[#413040] sm:text-3xl">
                INMOB es una plataforma de representación inmobiliaria centrada
                en la selección y comercialización de propiedades residenciales
                con criterio.
              </p>
              <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#554f52]">
                Operamos desde una lógica de curaduría, priorizando la calidad
                de los activos y la precisión en cada proceso. Trabajamos con
                compradores y propietarios que valoran una aproximación más
                afinada, donde el criterio marca la diferencia.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-6">
              <div className="border border-[#413040]/14 bg-[#f0eeeb] p-7">
                <h2 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#413040]">
                  Nuestra Visión
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#1c1a1b]">
                  Consolidar una forma más selectiva y estratégica de operar en
                  el sector inmobiliario, donde la curaduría y la discreción
                  definan el estándar.
                </p>
              </div>
              <div className="border border-[#413040]/14 bg-[#f0eeeb] p-7">
                <h2 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#413040]">
                  Nuestra Misión
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#1c1a1b]">
                  Seleccionar, representar y gestionar activos inmobiliarios
                  bajo criterios de valor, acompañando a clientes en decisiones
                  sólidas y bien fundamentadas.
                </p>
              </div>
            </div>
          </div>

          {/* 5 Values */}
          <div className="mt-16 border-t border-[#413040]/12 pt-14">
            <h2 className="font-display text-3xl font-medium text-[#413040]">
              Nuestros Valores
            </h2>
            <div className="mt-8 grid grid-cols-1 border-t border-l border-[#413040]/12 sm:grid-cols-2 lg:grid-cols-5">
              {COMPANY_VALUES.map((val) => (
                <div
                  key={val.name}
                  className="border-b border-r border-[#413040]/12 p-6"
                >
                  <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#44594e]">
                    {val.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#1c1a1b]">
                    {val.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="border-y border-[#413040]/10 bg-[#f0eeeb] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6c6368]">
              Profesionales de confianza
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-[#413040] sm:text-4xl">
              Nuestro equipo
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#554f52]">
              Somos reconocidos por nuestra forma de entender el real estate:
              desde la selección, la visión y una ejecución cuidada en cada
              proceso.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.name}
                className="flex flex-col border border-[#413040]/12 bg-white"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#e8e4dc]">
                  <Image
                    src={member.imageUrl}
                    alt={member.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#44594e]">
                      {member.role}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-medium text-[#413040]">
                      {member.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#554f52]">
                      {member.bio}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#413040]/10 pt-4">
                    <Link
                      href="/contacto"
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#413040] hover:text-[#44594e]"
                    >
                      <span>Contactar</span>
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl font-medium text-[#413040] sm:text-4xl">
                Contacta con nosotros
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#554f52]">
                Estamos aquí para ayudarte. Rellena el formulario y te
                responderemos lo antes posible.
              </p>
            </div>
            <div className="border border-[#413040]/12 bg-[#f0eeeb]/60 p-6 sm:p-10 lg:col-span-7">
              <InquiryForm
                mode="contact"
                contextTitle="Contacto desde Conócenos — INMOB"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
