import type { Metadata } from "next";
import { getAllProperties } from "@/lib/data";
import { FavoritesClient } from "@/components/FavoritesClient";

export const metadata: Metadata = {
  title: "Propiedades Guardadas",
  description:
    "Revise las propiedades seleccionadas y guardadas en su colección personal de INMOB.",
  alternates: { canonical: "/favoritos" },
  robots: { index: false, follow: true },
};

export default function FavoritosPage() {
  const properties = getAllProperties();

  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <header className="max-w-2xl border-b border-[#413040]/12 pb-8">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6c6368]">
            Selección personal
          </p>
          <h1 className="mt-2 font-display text-4xl font-medium text-[#413040] sm:text-5xl">
            Propiedades guardadas
          </h1>
          <p className="mt-3 text-base text-[#554f52]">
            Compare sus residencias favoritas guardadas en este navegador.
          </p>
        </header>

        <section aria-labelledby="favoritos-heading">
          <h2 id="favoritos-heading" className="sr-only">
            Lista de propiedades favoritas
          </h2>
          <FavoritesClient properties={properties} />
        </section>
      </div>
    </div>
  );
}
