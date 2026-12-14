import type { Metadata } from "next";
import Link from "next/link";
import { getBoadillaSaleProperties } from "@/lib/data";
import { CatalogClient } from "@/components/CatalogClient";
import { ArrowRightIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Propiedades en Venta en Boadilla del Monte",
  description:
    "Villas de lujo, chalets independientes y viviendas de autor en venta en Las Lomas, Olivar de Mirabal y Bonanza, Boadilla del Monte.",
  alternates: {
    canonical: "/propiedades-en-venta-en-boadilla-del-monte",
  },
};

export default function BoadillaPage() {
  const properties = getBoadillaSaleProperties();

  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <header className="grid grid-cols-1 gap-8 border-b border-[#413040]/12 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#44594e]">
              Especialización local · Las Lomas & Noroeste
            </p>
            <h1 className="mt-2 font-display text-4xl font-medium text-[#413040] sm:text-5xl">
              Propiedades en venta en Boadilla del Monte
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#554f52]">
              Nuestra sede en Urbanización Las Lomas nos sitúa en el corazón de
              uno de los enclaves residenciales más valorados de Madrid por su
              seguridad 24 horas, amplias parcelas privadas y arquitectura
              contemporánea.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 border border-[#413040]/25 px-5 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#413040] transition-colors hover:bg-[#413040] hover:text-white"
            >
              <span>Ver INMOB Projects en Las Lomas</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
        </header>

        <section aria-labelledby="boadilla-catalog-heading" className="mt-8">
          <h2 id="boadilla-catalog-heading" className="sr-only">
            Listado de propiedades en venta en Boadilla del Monte
          </h2>
          <CatalogClient
            properties={properties}
            mode="sale"
            initialCity="Boadilla del Monte"
          />
        </section>
      </div>
    </div>
  );
}
