import type { MetadataRoute } from "next";
import { PROJECTS, SITE_CONFIG } from "@/data/site";
import { getAllBlogs, getAllProperties, getPropertyHref } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url;

  const staticRoutes = [
    "",
    "/venta",
    "/alquiler",
    "/propiedades-en-venta-en-boadilla-del-monte",
    "/projects",
    "/private-access",
    "/vender",
    "/servicios",
    "/conocenos",
    "/blog",
    "/contacto",
    "/aviso-legal",
  ].map((route) => ({
    url: `${base}${route}/`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const projectRoutes = PROJECTS.map((p) => ({
    url: `${base}/${p.slug}/`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const propertyRoutes = getAllProperties().map((p) => ({
    url: `${base}${getPropertyHref(p)}/`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  const blogRoutes = getAllBlogs().map((b) => ({
    url: `${base}/blog/${b.slug}/`,
    lastModified: b.publishedAt ? new Date(b.publishedAt) : new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes, ...propertyRoutes, ...blogRoutes];
}
