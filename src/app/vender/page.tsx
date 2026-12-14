import type { Metadata } from "next";
import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";
import { getTestimonials } from "@/lib/data";
import { InquiryForm } from "@/components/InquiryForm";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";

export const metadata: Metadata = {
  title: "Vender con INMOB",
  description:
    "En INMOB HOMES trabajamos cada activo de forma individual, definiendo una estrategia acorde a su valor, ubicación y potencial.",
  alternates: { canonical: "/vender" },
};

const SELLING_PILLARS = [
  {
    title: "Cómo posicionar",
    text: "Producción editorial, fotografía arquitectónica y narrativa propia para presentar cada residencia a la altura de su singularidad.",
  },
  {
    title: "Cuándo salir al mercado",
    text: "Análisis de oferta comparable, estacionalidad de la demanda y valoración realista para proteger el valor patrimonial.",
  },
  {
    title: "A quién presentar el activo",
    text: "Exposición pública selectiva o comercialización confidencial off market ante compradores cualificados y verificados.",
  },
];

export default function VenderPage() {
  const testimonials = getTestimonials();

  return (
    <>
      <section className="relative flex min-h-[56svh] items-end overflow-hidden bg-[#1c1a1b] pt-28 pb-14">
        <Image
          src={SITE_CONFIG.heroImages.sellerBanner}
          alt={SITE_CONFIG.heroImages.sellerBannerAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1c1a1b]/85 via-[#413040]/45 to-[#1c1a1b]/35"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 text-white">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#e8e4dc]">
            Propietarios · Valoración estratégica
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-3xl font-medium leading-tight sm:text-5xl">
            En INMOB HOMES trabajamos cada activo de forma individual,
            definiendo una estrategia acorde a su valor, ubicación y potencial.
          </h1>
          <p className="mt-4 max-w-xl text-base text-[#e8e4dc]">
            No se trata de vender. Se trata de saber cómo.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-medium text-[#413040] sm:text-4xl">
              Vender es una cuestión de enfoque
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#554f52]">
              En INMOB HOMES definimos cómo, cuándo y a quién presentar cada
              activo, priorizando calidad de comprador, posicionamiento y
              resultado.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 border-t border-l border-[#413040]/12 md:grid-cols-3">
            {SELLING_PILLARS.map((item) => (
              <div
                key={item.title}
                className="border-b border-r border-[#413040]/12 p-7 sm:p-8"
              >
                <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#413040]">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#554f52]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          {/* Valuation Request Form */}
          <div className="mt-16 grid grid-cols-1 gap-12 border border-[#413040]/14 bg-[#f0eeeb] p-6 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#44594e]">
                Estudio confidencial
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium text-[#413040]">
                Solicitar valoración de tu propiedad
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#554f52]">
                Analizamos su vivienda con rigor de mercado, estudiando
                operaciones reales cerradas en su zona y definiendo si conviene
                comercialización selectiva o estrategia off market.
              </p>
            </div>
            <div className="lg:col-span-7">
              <InquiryForm
                mode="valuation"
                contextTitle="Solicitud de Valoración de Propiedad — INMOB"
                submitLabel="Solicitar valoración"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#413040]/10 bg-[#f0eeeb] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </section>
    </>
  );
}
