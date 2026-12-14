"use client";

import { useMemo, useState, useTransition } from "react";
import type { Property } from "@/types/real-estate";
import { PropertyCard } from "@/components/PropertyCard";
import { CloseIcon, SearchIcon } from "@/components/Icons";

interface CatalogClientProps {
  properties: Property[];
  mode: "sale" | "rental";
  initialCity?: string;
  initialSubType?: string;
}

const PAGE_SIZE = 12;

const CATEGORY_OPTIONS = [
  { value: "all", label: "Todas las tipologías" },
  { value: "detached", label: "Villas y Casas unifamiliares" },
  { value: "attached", label: "Pareados y Adosados" },
  { value: "flat", label: "Pisos y Áticos" },
  { value: "office", label: "Oficinas y Edificios" },
  { value: "plot", label: "Parcelas" },
];

const SALE_PRICE_RANGES = [
  { value: "all", label: "Cualquier precio" },
  { value: "0-1000000", label: "Hasta 1.000.000 €" },
  { value: "1000000-2500000", label: "1.000.000 € – 2.500.000 €" },
  { value: "2500000-4500000", label: "2.500.000 € – 4.500.000 €" },
  { value: "4500000-max", label: "Más de 4.500.000 €" },
];

const RENTAL_PRICE_RANGES = [
  { value: "all", label: "Cualquier renta" },
  { value: "0-2500", label: "Hasta 2.500 €/mes" },
  { value: "2500-4500", label: "2.500 € – 4.500 €/mes" },
  { value: "4500-max", label: "Más de 4.500 €/mes" },
];

function matchesCategory(propertyType: string, filter: string): boolean {
  if (filter === "all") return true;
  if (filter === "detached") {
    return (
      propertyType === "detached_house" ||
      propertyType === "house" ||
      propertyType === "villa"
    );
  }
  if (filter === "attached") {
    return (
      propertyType === "semi_detached_house" ||
      propertyType === "terraced_house"
    );
  }
  if (filter === "flat") {
    return (
      propertyType === "flat" ||
      propertyType === "penthouse" ||
      propertyType === "apartment" ||
      propertyType === "duplex"
    );
  }
  return propertyType === filter;
}

function matchesCity(city: string, filter: string): boolean {
  if (filter === "all") return true;
  if (filter === "Noroeste") {
    const lower = city.toLowerCase();
    return (
      lower.includes("majadahonda") ||
      lower.includes("rozas") ||
      lower.includes("galapagar") ||
      lower.includes("escorial")
    );
  }
  return city.toLowerCase() === filter.toLowerCase();
}

function matchesPriceRange(price: number | null, range: string): boolean {
  if (range === "all") return true;
  if (price === null) return false;
  const [minStr, maxStr] = range.split("-");
  const min = Number(minStr);
  if (maxStr === "max") return price >= min;
  const max = Number(maxStr);
  return price >= min && price <= max;
}

export function CatalogClient({
  properties,
  mode,
  initialCity = "all",
  initialSubType = "all",
}: CatalogClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [cityFilter, setCityFilter] = useState(initialCity);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [priceFilter, setPriceFilter] = useState("all");
  const [bedroomsFilter, setBedroomsFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("available");
  const [rentalModeFilter, setRentalModeFilter] = useState(initialSubType);
  const [sortBy, setSortBy] = useState("featured");
  const [page, setPage] = useState(1);
  const [isPending, startTransition] = useTransition();

  const cities = useMemo(() => {
    const unique = Array.from(
      new Set(properties.map((p) => p.city).filter(Boolean))
    ).sort((a, b) => a.localeCompare(b, "es"));
    return unique;
  }, [properties]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = properties.filter((p) => {
      if (mode === "rental" && rentalModeFilter === "vacacional") {
        if (p.operation !== "rental") return false;
      } else if (mode === "rental" && rentalModeFilter === "larga") {
        if (p.operation !== "longterm") return false;
      }

      if (statusFilter === "available" && p.status !== "available") {
        return false;
      }
      if (statusFilter === "closed" && p.status === "available") {
        return false;
      }

      if (!matchesCity(p.city, cityFilter)) return false;
      if (!matchesCategory(p.propertyType, categoryFilter)) return false;
      if (!matchesPriceRange(p.price, priceFilter)) return false;

      if (bedroomsFilter !== "all") {
        const minBeds = Number(bedroomsFilter);
        if ((p.bedrooms ?? 0) < minBeds) return false;
      }

      if (q) {
        const haystack = [
          p.title,
          p.city,
          p.area,
          p.housingEstate,
          p.reference,
          p.description,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    return list.toSorted((a, b) => {
      if (sortBy === "price-desc") {
        return (b.price ?? -1) - (a.price ?? -1);
      }
      if (sortBy === "price-asc") {
        return (a.price ?? Number.MAX_SAFE_INTEGER) -
          (b.price ?? Number.MAX_SAFE_INTEGER);
      }
      if (sortBy === "area-desc") {
        return (b.builtArea ?? 0) - (a.builtArea ?? 0);
      }
      // Default: available first, then highest price / flagship order
      if (a.status === "available" && b.status !== "available") return -1;
      if (a.status !== "available" && b.status === "available") return 1;
      return (b.price ?? 0) - (a.price ?? 0);
    });
  }, [
    properties,
    mode,
    rentalModeFilter,
    statusFilter,
    cityFilter,
    categoryFilter,
    priceFilter,
    bedroomsFilter,
    searchQuery,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const hasActiveFilters =
    searchQuery !== "" ||
    cityFilter !== "all" ||
    categoryFilter !== "all" ||
    priceFilter !== "all" ||
    bedroomsFilter !== "all" ||
    statusFilter !== "available" ||
    (mode === "rental" && rentalModeFilter !== "all");

  const resetFilters = () => {
    startTransition(() => {
      setSearchQuery("");
      setCityFilter("all");
      setCategoryFilter("all");
      setPriceFilter("all");
      setBedroomsFilter("all");
      setStatusFilter("available");
      setRentalModeFilter("all");
      setSortBy("featured");
      setPage(1);
    });
  };

  const priceRanges =
    mode === "sale" ? SALE_PRICE_RANGES : RENTAL_PRICE_RANGES;

  return (
    <div>
      {/* Filter Bar */}
      <div className="border border-[#413040]/14 bg-[#f0eeeb] p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* Search */}
          <div className="relative md:col-span-4">
            <label htmlFor="catalog-search" className="sr-only">
              Buscar propiedad por nombre, zona o referencia
            </label>
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6c6368]" />
            <input
              id="catalog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => {
                const v = e.target.value;
                startTransition(() => {
                  setSearchQuery(v);
                  setPage(1);
                });
              }}
              placeholder="Buscar zona, título o referencia..."
              className="w-full border border-[#413040]/20 bg-white py-2.5 pl-10 pr-3.5 text-sm text-[#1c1a1b] placeholder:text-[#6c6368]/70 focus:border-[#413040]"
            />
          </div>

          {/* City */}
          <div className="md:col-span-2">
            <label htmlFor="catalog-city" className="sr-only">
              Ubicación
            </label>
            <select
              id="catalog-city"
              value={cityFilter}
              onChange={(e) => {
                const v = e.target.value;
                startTransition(() => {
                  setCityFilter(v);
                  setPage(1);
                });
              }}
              className="w-full border border-[#413040]/20 bg-white px-3 py-2.5 text-sm text-[#1c1a1b] focus:border-[#413040]"
            >
              <option value="all">Todas las zonas</option>
              <option value="Noroeste">Urbanizaciones del Noroeste</option>
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Category */}
          <div className="md:col-span-2">
            <label htmlFor="catalog-category" className="sr-only">
              Tipología
            </label>
            <select
              id="catalog-category"
              value={categoryFilter}
              onChange={(e) => {
                const v = e.target.value;
                startTransition(() => {
                  setCategoryFilter(v);
                  setPage(1);
                });
              }}
              className="w-full border border-[#413040]/20 bg-white px-3 py-2.5 text-sm text-[#1c1a1b] focus:border-[#413040]"
            >
              {CATEGORY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Price */}
          <div className="md:col-span-2">
            <label htmlFor="catalog-price" className="sr-only">
              Rango de precio
            </label>
            <select
              id="catalog-price"
              value={priceFilter}
              onChange={(e) => {
                const v = e.target.value;
                startTransition(() => {
                  setPriceFilter(v);
                  setPage(1);
                });
              }}
              className="w-full border border-[#413040]/20 bg-white px-3 py-2.5 text-sm text-[#1c1a1b] focus:border-[#413040]"
            >
              {priceRanges.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Bedrooms */}
          <div className="md:col-span-2">
            <label htmlFor="catalog-beds" className="sr-only">
              Dormitorios mínimos
            </label>
            <select
              id="catalog-beds"
              value={bedroomsFilter}
              onChange={(e) => {
                const v = e.target.value;
                startTransition(() => {
                  setBedroomsFilter(v);
                  setPage(1);
                });
              }}
              className="w-full border border-[#413040]/20 bg-white px-3 py-2.5 text-sm text-[#1c1a1b] focus:border-[#413040]"
            >
              <option value="all">Dormitorios</option>
              <option value="1">1+ dormitorios</option>
              <option value="2">2+ dormitorios</option>
              <option value="3">3+ dormitorios</option>
              <option value="4">4+ dormitorios</option>
              <option value="5">5+ dormitorios</option>
              <option value="6">6+ dormitorios</option>
            </select>
          </div>
        </div>

        {/* Secondary controls bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#413040]/10 pt-4">
          <div className="flex flex-wrap items-center gap-2">
            {mode === "rental" ? (
              <div className="flex border border-[#413040]/20 bg-white">
                {[
                  { value: "all", label: "Todos" },
                  { value: "larga", label: "Larga estancia" },
                  { value: "vacacional", label: "Temporal" },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() =>
                      startTransition(() => {
                        setRentalModeFilter(opt.value);
                        setPage(1);
                      })
                    }
                    className={`px-3 py-1.5 text-xs font-medium tracking-[0.08em] uppercase transition-colors cursor-pointer ${
                      rentalModeFilter === opt.value
                        ? "bg-[#413040] text-white"
                        : "text-[#554f52] hover:text-[#413040]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            ) : null}

            <div className="flex border border-[#413040]/20 bg-white">
              {[
                { value: "available", label: "Disponibles" },
                { value: "all", label: "Todas" },
                {
                  value: "closed",
                  label: mode === "sale" ? "Vendidas" : "Alquiladas",
                },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() =>
                    startTransition(() => {
                      setStatusFilter(opt.value);
                      setPage(1);
                    })
                  }
                  className={`px-3 py-1.5 text-xs font-medium tracking-[0.08em] uppercase transition-colors cursor-pointer ${
                    statusFilter === opt.value
                      ? "bg-[#413040] text-white"
                      : "text-[#554f52] hover:text-[#413040]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {hasActiveFilters ? (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium tracking-[0.08em] uppercase text-[#413040] underline underline-offset-4 cursor-pointer"
              >
                <CloseIcon className="h-3.5 w-3.5" />
                <span>Limpiar filtros</span>
              </button>
            ) : null}
          </div>

          <div className="flex items-center gap-4">
            <p className="text-xs text-[#554f52]">
              <span className="font-semibold text-[#413040]">
                {filtered.length}
              </span>{" "}
              {filtered.length === 1 ? "propiedad" : "propiedades"}
            </p>
            <div className="flex items-center gap-2">
              <label
                htmlFor="catalog-sort"
                className="text-xs tracking-[0.1em] uppercase text-[#6c6368]"
              >
                Ordenar:
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => {
                  const v = e.target.value;
                  startTransition(() => {
                    setSortBy(v);
                    setPage(1);
                  });
                }}
                className="border border-[#413040]/20 bg-white px-2.5 py-1.5 text-xs text-[#1c1a1b] focus:border-[#413040]"
              >
                <option value="featured">Selección INMOB</option>
                <option value="price-desc">Precio: mayor a menor</option>
                <option value="price-asc">Precio: menor a mayor</option>
                <option value="area-desc">Mayor superficie</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {paginated.length === 0 ? (
        <div className="mt-10 border border-[#413040]/14 bg-[#f0eeeb]/50 px-6 py-16 text-center">
          <h3 className="font-display text-2xl font-medium text-[#413040]">
            No hay propiedades que coincidan con estos criterios
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#554f52]">
            Pruebe a ampliar el rango de búsqueda o consulte nuestra cartera
            privada off market para oportunidades fuera de catálogo.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 bg-[#413040] px-6 py-3 text-xs font-medium tracking-[0.16em] uppercase text-white transition-colors hover:bg-[#2e202d] cursor-pointer"
          >
            Restablecer catálogo
          </button>
        </div>
      ) : (
        <div
          className={`mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 transition-opacity ${
            isPending ? "opacity-70" : "opacity-100"
          }`}
        >
          {paginated.map((property, idx) => (
            <PropertyCard
              key={property.id}
              property={property}
              priority={safePage === 1 && idx < 3}
              className="catalog-item-visibility"
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 ? (
        <nav
          aria-label="Paginación de propiedades"
          className="mt-12 flex items-center justify-center gap-2 border-t border-[#413040]/12 pt-8"
        >
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => {
              startTransition(() => setPage((p) => Math.max(1, p - 1)));
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="border border-[#413040]/20 bg-white px-4 py-2 text-xs font-medium tracking-[0.14em] uppercase text-[#413040] disabled:opacity-40 hover:border-[#413040] cursor-pointer disabled:cursor-not-allowed"
          >
            Anterior
          </button>

          {Array.from({ length: totalPages }).map((_, idx) => {
            const pNum = idx + 1;
            const active = pNum === safePage;
            return (
              <button
                key={pNum}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => {
                  startTransition(() => setPage(pNum));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`h-9 w-9 border text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "border-[#413040] bg-[#413040] text-white"
                    : "border-[#413040]/20 bg-white text-[#413040] hover:border-[#413040]"
                }`}
              >
                {pNum}
              </button>
            );
          })}

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => {
              startTransition(() =>
                setPage((p) => Math.min(totalPages, p + 1))
              );
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="border border-[#413040]/20 bg-white px-4 py-2 text-xs font-medium tracking-[0.14em] uppercase text-[#413040] disabled:opacity-40 hover:border-[#413040] cursor-pointer disabled:cursor-not-allowed"
          >
            Siguiente
          </button>
        </nav>
      ) : null}
    </div>
  );
}
