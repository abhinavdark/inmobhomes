import type { Metadata } from "next";
import { getRentalProperties } from "@/lib/data";
import { CatalogClient } from "@/components/CatalogClient";

export const metadata: Metadata = {
  title: "Propiedades en Alquiler",
  description:
    "Viviendas residenciales y espacios corporativos en alquiler en Madrid, La Finca, Monte del Pilar, Las Rozas y Boadilla del Monte.",
  alternates: {
    canonical: "/alquiler",
  },
};

export default async function AlquilerPage({
  searchParams,
}: {
  searchParams: Promise<{ city?: string; tipo?: string }>;
}) {
  const params = await searchParams;
  const properties = getRentalProperties();
  const initialCity = params.city || "all";
  const initialSubType = params.tipo === "vacacional" ? "vacacional" : "all";

  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <header className="max-w-3xl border-b border-[#413040]/12 pb-8">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6c6368]">
            Arrendamiento residencial y corporativo
          </p>
          <h1 className="mt-2 font-display text-4xl font-medium text-[#413040] sm:text-5xl">
            Propiedades en alquiler
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#554f52]">
            Selección de viviendas de larga estancia, alquiler temporal
            amueblado de lujo y oficinas representativas en Madrid y el noroeste.
          </p>
        </header>

        <section aria-labelledby="alquiler-catalog-heading" className="mt-8">
          <h2 id="alquiler-catalog-heading" className="sr-only">
            Listado de propiedades en alquiler
          </h2>
          <CatalogClient
            properties={properties}
            mode="rental"
            initialCity={initialCity}
            initialSubType={initialSubType}
          />
        </section>
      </div>
    </div>
  );
}
