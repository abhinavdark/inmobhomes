import type { Metadata } from "next";
import { getSaleProperties } from "@/lib/data";
import { CatalogClient } from "@/components/CatalogClient";

export const metadata: Metadata = {
  title: "Propiedades en Venta",
  description:
    "Explore nuestra selección de villas, chalets independientes y pisos de lujo en venta en Boadilla del Monte, Pozuelo de Alarcón, Madrid y Noroeste.",
  alternates: {
    canonical: "/venta",
  },
};

export default async function VentaPage({
  searchParams,
}: {
  searchParams: Promise<{ city?: string }>;
}) {
  const params = await searchParams;
  const properties = getSaleProperties();
  const initialCity = params.city || "all";

  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <header className="max-w-3xl border-b border-[#413040]/12 pb-8">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6c6368]">
            Colección en venta
          </p>
          <h1 className="mt-2 font-display text-4xl font-medium text-[#413040] sm:text-5xl">
            Propiedades seleccionadas en venta
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#554f52]">
            Residencias singulares en Madrid Centro, Las Lomas, Boadilla del
            Monte, Pozuelo de Alarcón y el noroeste de Madrid, filtradas bajo
            criterio arquitectónico y patrimonial.
          </p>
        </header>

        <section aria-labelledby="venta-catalog-heading" className="mt-8">
          <h2 id="venta-catalog-heading" className="sr-only">
            Listado de propiedades en venta
          </h2>
          <CatalogClient
            properties={properties}
            mode="sale"
            initialCity={initialCity}
          />
        </section>
      </div>
    </div>
  );
}
