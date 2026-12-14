"use client";

import Link from "next/link";
import type { Property } from "@/types/real-estate";
import { useFavorites } from "@/components/FavoriteButton";
import { PropertyCard } from "@/components/PropertyCard";
import { ArrowRightIcon } from "@/components/Icons";

export function FavoritesClient({ properties }: { properties: Property[] }) {
  const favoriteIds = useFavorites();

  const saved = properties.filter((p) => favoriteIds.includes(p.id));

  if (saved.length === 0) {
    return (
      <div className="mt-10 border border-[#413040]/14 bg-[#f0eeeb]/60 px-6 py-16 text-center">
        <h2 className="font-display text-2xl font-medium text-[#413040]">
          Su selección de favoritos está vacía
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#554f52]">
          Guarde las propiedades que llamen su atención pulsando el icono de
          favoritos en cualquier ficha o tarjeta del catálogo.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-4">
          <Link
            href="/venta"
            className="inline-flex items-center gap-2 bg-[#413040] px-6 py-3 text-xs font-medium tracking-[0.16em] uppercase text-white transition-colors hover:bg-[#2e202d]"
          >
            <span>Explorar propiedades en venta</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-10">
      <p className="text-sm text-[#554f52]">
        <span className="font-semibold text-[#413040]">{saved.length}</span>{" "}
        {saved.length === 1
          ? "propiedad guardada"
          : "propiedades guardadas"}
      </p>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {saved.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
}
