import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_CONFIG } from "@/data/site";
import {
  getAllProperties,
  getPropertyBySlug,
  getPropertyHref,
  getRelatedProperties,
} from "@/lib/data";
import {
  formatArea,
  formatPrice,
  getFeatureLabel,
  getFurnitureLabel,
  getHeatingLabel,
  getOrientationLabel,
  getPoolLabel,
  getPropertyTypeLabel,
  getStatusLabel,
} from "@/lib/format";
import { FavoriteButton } from "@/components/FavoriteButton";
import { InquiryForm } from "@/components/InquiryForm";
import { PropertyCard } from "@/components/PropertyCard";
import { PropertyGallery } from "@/components/PropertyGallery";
import {
  AreaIcon,
  BathIcon,
  BedIcon,
  CheckIcon,
  ChevronLeftIcon,
  PhoneIcon,
  PlotIcon,
} from "@/components/Icons";

export function generateStaticParams() {
  return getAllProperties().map((p) => {
    const opSegment =
      p.operation === "sale"
        ? "venta"
        : p.operation === "longterm"
          ? "alquiler"
          : "alquiler-vacacional";
    return {
      operation: opSegment,
      slug: p.slug,
    };
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ operation: string; slug: string }>;
}): Promise<Metadata> {
  const { operation, slug } = await params;
  const property = getPropertyBySlug(operation, slug);
  if (!property) {
    return { title: "Propiedad no encontrada" };
  }

  const price = formatPrice(
    property.price,
    property.operation,
    property.consultPrice
  );
  const location = [property.housingEstate || property.area, property.city]
    .filter(Boolean)
    .join(", ");
  const description = `${getPropertyTypeLabel(property.propertyType)} en ${location || "Madrid"} · ${price}. ${property.description.slice(0, 140)}`;
  const canonical = getPropertyHref(property);

  return {
    title: property.title,
    description,
    alternates: { canonical },
    openGraph: {
      title: `${property.title} | INMOB`,
      description,
      url: `${SITE_CONFIG.url}${canonical}`,
      images: property.images[0]
        ? [{ url: property.images[0].url, alt: property.title }]
        : undefined,
    },
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ operation: string; slug: string }>;
}) {
  const { operation, slug } = await params;
  const property = getPropertyBySlug(operation, slug);
  if (!property) notFound();

  const related = getRelatedProperties(property, 3);
  const backHref = property.operation === "sale" ? "/venta" : "/alquiler";
  const backLabel =
    property.operation === "sale"
      ? "Volver a propiedades en venta"
      : "Volver a alquileres";

  const priceLabel = formatPrice(
    property.price,
    property.operation,
    property.consultPrice
  );
  const builtLabel = formatArea(property.builtArea);
  const usefulLabel = formatArea(property.usefulArea);
  const plotLabel = formatArea(property.plotArea);
  const locationLabel = [
    property.housingEstate || property.area,
    property.city,
    property.province !== property.city ? property.province : null,
  ]
    .filter(Boolean)
    .join(", ");

  const chars = property.characteristics || {};
  const heatingLabel = getHeatingLabel(chars.heating);
  const poolLabel = getPoolLabel(chars.pool);
  const furnitureLabel = getFurnitureLabel(chars.furniture);
  const orientations = (chars.orientations ?? []).map(getOrientationLabel);

  const amenityTags = Array.from(
    new Set([
      ...(chars.features ?? []),
      ...(chars.equipment ?? []),
    ])
  ).map(getFeatureLabel);

  const paragraphs = property.description
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const listingJsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.title,
    description: property.description.slice(0, 300),
    url: `${SITE_CONFIG.url}${getPropertyHref(property)}`,
    image: property.images.slice(0, 5).map((i) => i.url),
    offers: property.price
      ? {
          "@type": "Offer",
          price: property.price,
          priceCurrency: "EUR",
          availability:
            property.status === "available"
              ? "https://schema.org/InStock"
              : "https://schema.org/SoldOut",
        }
      : undefined,
    address: {
      "@type": "PostalAddress",
      addressLocality: property.city || "Madrid",
      addressRegion: property.province || "Madrid",
      addressCountry: "ES",
    },
  };

  return (
    <div className="pt-24 pb-20 sm:pt-28 sm:pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listingJsonLd) }}
      />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Breadcrumb */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] uppercase text-[#554f52] hover:text-[#413040]"
          >
            <ChevronLeftIcon className="h-4 w-4" />
            <span>{backLabel}</span>
          </Link>

          <FavoriteButton
            propertyId={property.id}
            propertyTitle={property.title}
            variant="button"
          />
        </div>

        {/* Immersive Gallery */}
        <PropertyGallery images={property.images} title={property.title} />

        {/* Header & Key Specs + Enquiry Sidebar */}
        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Main Editorial Content */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium tracking-[0.16em] uppercase text-[#6c6368]">
              <span>{getPropertyTypeLabel(property.propertyType)}</span>
              {property.reference ? (
                <>
                  <span aria-hidden="true">/</span>
                  <span>Ref. {property.reference}</span>
                </>
              ) : null}
              {property.status !== "available" ? (
                <span className="bg-[#44594e] px-2.5 py-0.5 text-[11px] text-white">
                  {getStatusLabel(property.status)}
                </span>
              ) : null}
            </div>

            <h1 className="mt-3 font-display text-3xl font-medium leading-tight text-[#1c1a1b] sm:text-4xl lg:text-[2.75rem]">
              {property.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#413040]/12 pb-6">
              <p className="text-base text-[#554f52]">{locationLabel}</p>
              <p className="font-display text-3xl font-semibold text-[#413040]">
                {priceLabel}
              </p>
            </div>

            {/* Architectural Spec Strip */}
            <dl className="grid grid-cols-2 gap-4 border-b border-[#413040]/12 py-6 sm:grid-cols-4">
              {property.bedrooms !== null && property.bedrooms > 0 ? (
                <div className="border-l border-[#413040]/15 pl-4">
                  <dt className="flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#6c6368]">
                    <BedIcon className="h-3.5 w-3.5" />
                    <span>Dormitorios</span>
                  </dt>
                  <dd className="mt-1 font-display text-2xl font-medium text-[#1c1a1b]">
                    {property.bedrooms}
                  </dd>
                </div>
              ) : null}

              {property.bathrooms !== null && property.bathrooms > 0 ? (
                <div className="border-l border-[#413040]/15 pl-4">
                  <dt className="flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#6c6368]">
                    <BathIcon className="h-3.5 w-3.5" />
                    <span>Baños</span>
                  </dt>
                  <dd className="mt-1 font-display text-2xl font-medium text-[#1c1a1b]">
                    {property.bathrooms}
                  </dd>
                </div>
              ) : null}

              {builtLabel ? (
                <div className="border-l border-[#413040]/15 pl-4">
                  <dt className="flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#6c6368]">
                    <AreaIcon className="h-3.5 w-3.5" />
                    <span>Superficie construida</span>
                  </dt>
                  <dd className="mt-1 font-display text-2xl font-medium text-[#1c1a1b]">
                    {builtLabel}
                  </dd>
                </div>
              ) : null}

              {plotLabel ? (
                <div className="border-l border-[#413040]/15 pl-4">
                  <dt className="flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#6c6368]">
                    <PlotIcon className="h-3.5 w-3.5" />
                    <span>Parcela</span>
                  </dt>
                  <dd className="mt-1 font-display text-2xl font-medium text-[#1c1a1b]">
                    {plotLabel}
                  </dd>
                </div>
              ) : usefulLabel ? (
                <div className="border-l border-[#413040]/15 pl-4">
                  <dt className="flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#6c6368]">
                    <AreaIcon className="h-3.5 w-3.5" />
                    <span>Superficie útil</span>
                  </dt>
                  <dd className="mt-1 font-display text-2xl font-medium text-[#1c1a1b]">
                    {usefulLabel}
                  </dd>
                </div>
              ) : null}
            </dl>

            {/* Detailed Description */}
            <section className="py-8 border-b border-[#413040]/12">
              <h2 className="font-display text-2xl font-medium text-[#413040]">
                Descripción de la propiedad
              </h2>
              <div className="mt-5 space-y-4 max-w-[68ch] text-base leading-[1.75] text-[#1c1a1b]">
                {paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </section>

            {/* Technical Specs & Features */}
            <section className="py-8 border-b border-[#413040]/12">
              <h2 className="font-display text-2xl font-medium text-[#413040]">
                Características y equipamiento
              </h2>

              <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {usefulLabel ? (
                  <div className="bg-[#f0eeeb] p-4">
                    <dt className="text-[11px] tracking-[0.14em] uppercase text-[#6c6368]">
                      Superficie útil
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#1c1a1b]">
                      {usefulLabel}
                    </dd>
                  </div>
                ) : null}
                {heatingLabel ? (
                  <div className="bg-[#f0eeeb] p-4">
                    <dt className="text-[11px] tracking-[0.14em] uppercase text-[#6c6368]">
                      Climatización / Calefacción
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#1c1a1b]">
                      {heatingLabel}
                    </dd>
                  </div>
                ) : null}
                {poolLabel ? (
                  <div className="bg-[#f0eeeb] p-4">
                    <dt className="text-[11px] tracking-[0.14em] uppercase text-[#6c6368]">
                      Piscina
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#1c1a1b]">
                      {poolLabel}
                    </dd>
                  </div>
                ) : null}
                {orientations.length > 0 ? (
                  <div className="bg-[#f0eeeb] p-4">
                    <dt className="text-[11px] tracking-[0.14em] uppercase text-[#6c6368]">
                      Orientación
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#1c1a1b]">
                      {orientations.join(", ")}
                    </dd>
                  </div>
                ) : null}
                {furnitureLabel ? (
                  <div className="bg-[#f0eeeb] p-4">
                    <dt className="text-[11px] tracking-[0.14em] uppercase text-[#6c6368]">
                      Mobiliario
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#1c1a1b]">
                      {furnitureLabel}
                    </dd>
                  </div>
                ) : null}
                {property.energyRating?.consumption ? (
                  <div className="bg-[#f0eeeb] p-4">
                    <dt className="text-[11px] tracking-[0.14em] uppercase text-[#6c6368]">
                      Certificación energética
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#1c1a1b]">
                      Consumo {property.energyRating.consumption}
                      {property.energyRating.emissions
                        ? ` · Emisiones ${property.energyRating.emissions}`
                        : ""}
                    </dd>
                  </div>
                ) : null}
              </dl>

              {amenityTags.length > 0 ? (
                <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {amenityTags.map((label) => (
                    <li
                      key={label}
                      className="flex items-center gap-2 text-sm text-[#1c1a1b]"
                    >
                      <CheckIcon className="h-4 w-4 shrink-0 text-[#44594e]" />
                      <span>{label}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          </div>

          {/* Right Sticky Enquiry Column */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 border border-[#413040]/15 bg-[#f0eeeb] p-6 sm:p-8">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#44594e]">
                Asesoramiento privado
              </p>
              <h2 className="mt-2 font-display text-2xl font-medium text-[#413040]">
                Solicitar dossier o visita privada
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#554f52]">
                Ref. {property.reference || "INMOB"} · Respuesta directa con
                nuestro equipo en Urbanización Las Lomas.
              </p>

              <div className="mt-5 flex flex-col gap-2.5 border-y border-[#413040]/12 py-4 text-sm">
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-flex items-center gap-2 font-medium text-[#413040] hover:underline underline-offset-4"
                >
                  <PhoneIcon className="h-4 w-4" />
                  <span>{SITE_CONFIG.contact.phone}</span>
                </a>
                <a
                  href={SITE_CONFIG.contact.landlineHref}
                  className="inline-flex items-center gap-2 text-[#554f52] hover:text-[#413040] hover:underline underline-offset-4"
                >
                  <PhoneIcon className="h-4 w-4" />
                  <span>{SITE_CONFIG.contact.landline}</span>
                </a>
              </div>

              <div className="mt-6">
                <InquiryForm
                  mode="property"
                  contextTitle={`Consulta sobre ${property.title} (Ref. ${property.reference})`}
                  defaultMessage={`Hola, me gustaría recibir más información y concertar una visita para la propiedad "${property.title}" (Ref. ${property.reference}).`}
                  submitLabel="Solicitar información"
                />
              </div>
            </div>
          </aside>
        </div>

        {/* Related Properties */}
        {related.length > 0 ? (
          <section className="mt-20 border-t border-[#413040]/12 pt-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6c6368]">
                  Selección relacionada
                </p>
                <h2 className="mt-2 font-display text-3xl font-medium text-[#413040]">
                  Otras propiedades que podrían encajar
                </h2>
              </div>
              <Link
                href={backHref}
                className="text-xs font-semibold tracking-[0.14em] uppercase text-[#413040] underline underline-offset-4"
              >
                Ver catálogo completo
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item) => (
                <PropertyCard key={item.id} property={item} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
