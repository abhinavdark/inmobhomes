import { cache } from "react";
import rawProperties from "@/data/properties.json";
import rawBlogs from "@/data/blogs.json";
import rawTestimonials from "@/data/testimonials.json";
import type {
  BlogArticle,
  OperationType,
  Property,
  Testimonial,
} from "@/types/real-estate";

const properties = rawProperties as Property[];
const blogs = rawBlogs as BlogArticle[];
const testimonials = rawTestimonials as Testimonial[];

const FEATURED_SALE_SLUGS = [
  "villa-de-lujo-reformada-en-las-lomas-boadilla-del-monte-1304",
  "villa-santa-barbara-donde-la-luz-transforma-el-espacio-1336",
  "chalet-independiente-q-homes-geotermia-y-fotovoltaica-1204",
];

const COMPLETED_SLUGS = [
  "casa-sella-arquitectura-contemporanea-en-las-lomas-1329",
  "distinguido-chalet-de-lujo-a-estrenar-urbanizacion-las-lomas-1286",
  "moderno-chalet-independiente-estilo-nordico-en-las-lomas-1279",
];

export const getAllProperties = cache((): Property[] => properties);

export const getSaleProperties = cache((): Property[] =>
  properties.filter((p) => p.operation === "sale")
);

export const getRentalProperties = cache((): Property[] =>
  properties.filter((p) => p.operation === "longterm" || p.operation === "rental")
);

export const getFeaturedCollection = cache((): Property[] => {
  const map = new Map(properties.map((p) => [p.slug, p]));
  const picked = FEATURED_SALE_SLUGS.map((s) => map.get(s)).filter(
    (p): p is Property => Boolean(p)
  );
  if (picked.length === 3) return picked;
  return properties
    .filter((p) => p.operation === "sale" && p.status === "available")
    .slice(0, 3);
});

export const getCompletedOperations = cache((): Property[] => {
  const map = new Map(properties.map((p) => [p.slug, p]));
  return COMPLETED_SLUGS.map((s) => map.get(s)).filter(
    (p): p is Property => Boolean(p)
  );
});

export const getBoadillaSaleProperties = cache((): Property[] =>
  properties.filter(
    (p) =>
      p.operation === "sale" &&
      p.city.toLowerCase().includes("boadilla")
  )
);

export const getPropertyBySlug = cache(
  (operationSlug: string, slug: string): Property | null => {
    const opMap: Record<string, OperationType> = {
      venta: "sale",
      alquiler: "longterm",
      "alquiler-vacacional": "rental",
    };
    const op = opMap[operationSlug];
    if (op) {
      const exact = properties.find(
        (p) => p.operation === op && p.slug === slug
      );
      if (exact) return exact;
    }
    return properties.find((p) => p.slug === slug) ?? null;
  }
);

export function getPropertyHref(property: Property): string {
  const opSegment =
    property.operation === "sale"
      ? "venta"
      : property.operation === "longterm"
        ? "alquiler"
        : "alquiler-vacacional";
  return `/propiedad/${opSegment}/${property.slug}`;
}

export const getLocationCounts = cache((): Record<string, number> => {
  const sale = getSaleProperties().filter((p) => p.status === "available");
  let madrid = 0;
  let boadilla = 0;
  let pozuelo = 0;
  let noroeste = 0;

  for (const p of sale) {
    const c = p.city.toLowerCase();
    if (c === "madrid") madrid += 1;
    else if (c.includes("boadilla")) boadilla += 1;
    else if (c.includes("pozuelo")) pozuelo += 1;
    else if (
      c.includes("majadahonda") ||
      c.includes("rozas") ||
      c.includes("galapagar") ||
      c.includes("escorial")
    ) {
      noroeste += 1;
    }
  }
  return {
    Madrid: madrid,
    "Boadilla del Monte": boadilla,
    "Pozuelo de Alarcón": pozuelo,
    Noroeste: noroeste,
  };
});

export const getRelatedProperties = cache(
  (current: Property, limit = 3): Property[] => {
    return properties
      .filter(
        (p) =>
          p.id !== current.id &&
          p.operation === current.operation &&
          p.status === "available"
      )
      .sort((a, b) => {
        const sameCityA = a.city === current.city ? 1 : 0;
        const sameCityB = b.city === current.city ? 1 : 0;
        if (sameCityA !== sameCityB) return sameCityB - sameCityA;
        return (b.price ?? 0) - (a.price ?? 0);
      })
      .slice(0, limit);
  }
);

export const getAllBlogs = cache((): BlogArticle[] => blogs);

export const getBlogBySlug = cache(
  (slug: string): BlogArticle | null =>
    blogs.find((b) => b.slug === slug) ?? null
);

export const getTestimonials = cache((): Testimonial[] => testimonials);
