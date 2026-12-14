import type { Metadata } from "next";
import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";
import { InquiryForm } from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Colección Privada Off Market",
  description:
    "Descubra nuestra cuidada selección de propiedades off market, gestionadas de forma privada y fuera de los canales habituales.",
  alternates: { canonical: "/private-access" },
};

export default function PrivateAccessPage() {
  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between bg-[#413040] p-8 text-white sm:p-12 lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#e8e4dc]/80">
                Off Market · Acceso restringido
              </p>
              <h1 className="mt-4 font-display text-4xl font-medium leading-tight sm:text-5xl">
                Entrar a la Colección Privada
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#e8e4dc]">
                Descubra nuestra cuidada selección de propiedades off market,
                gestionadas de forma privada y fuera de los canales habituales.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#e8e4dc]/80">
                Déjenos sus datos y criterios de búsqueda para que nuestro
                equipo evalúe qué activos confidenciales encajan con sus
                requisitos.
              </p>
            </div>

            <div className="relative mt-10 aspect-[16/10] w-full overflow-hidden border border-white/15">
              <Image
                src={SITE_CONFIG.heroImages.ctaStrip}
                alt={SITE_CONFIG.heroImages.ctaStripAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="border border-[#413040]/14 bg-[#f0eeeb] p-6 sm:p-12 lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#44594e]">
              Registro de comprador cualificado
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-[#413040]">
              Solicita acceso
            </h2>
            <p className="mt-2 text-sm text-[#554f52]">
              Facilita tus datos para acceder a nuestra colección privada.
            </p>
            <div className="mt-8">
              <InquiryForm
                mode="private-access"
                contextTitle="Solicitud de Acceso a Colección Privada Off Market"
                submitLabel="Solicitar acceso privado"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
