import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/types/real-estate";
import {
  formatArea,
  formatPrice,
  getPropertyTypeLabel,
  getStatusLabel,
} from "@/lib/format";
import { getPropertyHref } from "@/lib/data";
import { FavoriteButton } from "@/components/FavoriteButton";
import {
  AreaIcon,
  BathIcon,
  BedIcon,
  PlotIcon,
} from "@/components/Icons";

export function PropertyCard({
  property,
  priority = false,
  className = "",
}: {
  property: Property;
  priority?: boolean;
  className?: string;
}) {
  const href = getPropertyHref(property);
  const cover = property.images[0];
  const priceLabel = formatPrice(
    property.price,
    property.operation,
    property.consultPrice
  );
  const builtLabel = formatArea(property.builtArea);
  const plotLabel = formatArea(property.plotArea);
  const locationLabel = [property.housingEstate || property.area, property.city]
    .filter(Boolean)
    .join(", ");

  const isClosed =
    property.status === "sold" ||
    property.status === "reserved" ||
    property.status === "rented";

  return (
    <article
      className={`group flex flex-col border border-[#413040]/12 bg-white transition-colors duration-300 hover:border-[#413040]/35 ${className}`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e8e4dc]">
        <Link href={href} className="block h-full w-full">
          {cover ? (
            <Image
              src={cover.url}
              alt={cover.alt || property.title}
              fill
              priority={priority}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-xs uppercase tracking-[0.2em] text-[#6c6368]">
              INMOB
            </div>
          )}
        </Link>

        {/* Top-left subtle status tag */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5">
          {isClosed ? (
            <span className="bg-[#44594e] px-2.5 py-1 text-[11px] font-medium tracking-[0.14em] uppercase text-white">
              {getStatusLabel(property.status)}
            </span>
          ) : property.isNewBuild ? (
            <span className="bg-[#413040] px-2.5 py-1 text-[11px] font-medium tracking-[0.14em] uppercase text-white">
              Obra nueva
            </span>
          ) : null}
        </div>

        <div className="absolute right-3 top-3 z-10">
          <FavoriteButton
            propertyId={property.id}
            propertyTitle={property.title}
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] font-medium tracking-[0.14em] uppercase text-[#6c6368]">
            <span>{getPropertyTypeLabel(property.propertyType)}</span>
            {property.reference ? (
              <span>Ref. {property.reference}</span>
            ) : null}
          </div>

          <h3 className="mt-2 font-display text-xl font-medium leading-snug text-[#1c1a1b] transition-colors group-hover:text-[#413040] line-clamp-2">
            <Link href={href}>{property.title}</Link>
          </h3>

          {locationLabel ? (
            <p className="mt-1.5 text-sm text-[#554f52]">{locationLabel}</p>
          ) : null}
        </div>

        <div className="mt-5 border-t border-[#413040]/10 pt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-base font-semibold tracking-[0.02em] text-[#413040]">
              {priceLabel}
            </p>
            <Link
              href={href}
              className="text-xs font-medium tracking-[0.14em] uppercase text-[#44594e] underline-offset-4 hover:underline"
            >
              Ver propiedad
            </Link>
          </div>

          <dl className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-[#554f52] sm:flex sm:flex-wrap sm:items-center sm:gap-x-4">
            {property.bedrooms !== null && property.bedrooms > 0 ? (
              <div className="flex items-center gap-1.5">
                <BedIcon className="h-3.5 w-3.5 text-[#6c6368]" />
                <dt className="sr-only">Dormitorios</dt>
                <dd>{property.bedrooms} hab.</dd>
              </div>
            ) : null}
            {property.bathrooms !== null && property.bathrooms > 0 ? (
              <div className="flex items-center gap-1.5">
                <BathIcon className="h-3.5 w-3.5 text-[#6c6368]" />
                <dt className="sr-only">Baños</dt>
                <dd>{property.bathrooms} baños</dd>
              </div>
            ) : null}
            {builtLabel ? (
              <div className="flex items-center gap-1.5">
                <AreaIcon className="h-3.5 w-3.5 text-[#6c6368]" />
                <dt className="sr-only">Superficie construida</dt>
                <dd>{builtLabel}</dd>
              </div>
            ) : null}
            {plotLabel ? (
              <div className="flex items-center gap-1.5">
                <PlotIcon className="h-3.5 w-3.5 text-[#6c6368]" />
                <dt className="sr-only">Parcela</dt>
                <dd>{plotLabel} parc.</dd>
              </div>
            ) : null}
          </dl>
        </div>
      </div>
    </article>
  );
}
