import type { ProjectDevelopment } from "@/types/real-estate";

export const SITE_CONFIG = {
  brandName: "INMOB",
  brandFull: "INMOB Homes",
  tagline: "Real Estate con criterio",
  description:
    "Propiedades residenciales seleccionadas, operaciones off market y asesoramiento inmobiliario estratégico en ubicaciones premium.",
  url: "https://www.inmobhomes.com",
  logoUrl:
    "https://app-api.paagees.com/uploads/019cb348-7862-761a-90b9-4120825dfb62/general/2026/04/19/05/019da7a2-c76e-7688-9a5c-e307009bd805.webp",
  monogramUrl:
    "https://app-api.paagees.com/uploads/019cb348-7862-761a-90b9-4120825dfb62/general/2026/04/19/46/019da7a2-51bd-72cd-80ec-67cbf0163246.webp",
  contact: {
    email: "info@inmobhomes.com",
    landline: "+34 911 677 244",
    landlineHref: "tel:+34911677244",
    phone: "+34 633 83 39 40",
    phoneHref: "tel:+34633833940",
    whatsappHref: "https://wa.me/34633833940",
    officeLabel: "Urbanización Las Lomas",
    cityLabel: "Boadilla del Monte, Madrid",
    streetAddress: "Valle Tobalina 22",
    postalCode: "28669",
    locality: "Boadilla del Monte",
    country: "España",
    hoursWeekday: "Lunes a Viernes · 09:00 – 20:00",
    hoursSaturday: "Sábado · 09:00 – 14:00",
    legalName: "HOSTALNET PROPIEDADES SL",
    taxId: "B55417869",
  },
  social: {
    instagram: "https://www.instagram.com/inmobhomes/?hl=es",
    linkedin: "https://www.linkedin.com/company/18714513/admin/dashboard/",
    youtube: "https://www.youtube.com/watch?v=nXEelA2wqtc",
    facebook:
      "https://www.facebook.com/profile.php?id=61585902223057&locale=es_ES",
  },
  heroImages: {
    main: "/images/home/hero-main.webp",
    mainAlt:
      "Residencia arquitectónica contemporánea con piscina y terraza de madera al atardecer",
    advisory: "/images/home/advisory.webp",
    advisoryAlt:
      "Piscina de líneas puras frente a vivienda moderna de grandes ventanales rodeada de vegetación",
    sellerBanner: "/images/home/seller-banner.webp",
    sellerBannerAlt:
      "Casa contemporánea de piedra y grandes ventanales rodeada de jardín consolidado",
    buyerBanner: "/images/home/buyer-banner.webp",
    buyerBannerAlt:
      "Galería arquitectónica luminosa revestida en madera con ventanales al jardín",
    serviciosHero:
      "https://app-api.paagees.com/uploads/019cb348-7862-761a-90b9-4120825dfb62/general/2026/04/28/f9/019dd59b-9680-779e-ba0a-0f69201903f9.webp",
    serviciosHeroAlt:
      "Salón contemporáneo con sofá curvo, mobiliario escultórico y luz natural",
    projectsHero:
      "https://app-api.paagees.com/uploads/019cb348-7862-761a-90b9-4120825dfb62/general/2026/09/02/e8/01a060e6-2094-7718-9fed-d793dca5b1e8.webp",
    projectsHeroAlt:
      "Arquitectura residencial contemporánea comercializada por INMOB Projects",
    ctaStrip:
      "https://app-api.paagees.com/uploads/019cb348-7862-761a-90b9-4120825dfb62/general/2026/04/29/c9/019ddacf-ca85-71ae-928a-f203460eabc9.webp",
    ctaStripAlt:
      "Villa contemporánea blanca con piscina rectangular en parcela privada",
  },
} as const;

export const NAV_LINKS = [
  { label: "Propiedades", href: "/venta" },
  { label: "Alquiler", href: "/alquiler" },
  { label: "Off Market", href: "/private-access" },
  { label: "Projects", href: "/projects" },
  { label: "Vender", href: "/vender" },
  { label: "Servicios", href: "/servicios" },
  { label: "Conócenos", href: "/conocenos" },
  { label: "Journal", href: "/blog" },
  { label: "Contacto", href: "/contacto" },
] as const;

export const SPECIALIZATIONS = [
  {
    id: "venta-selectiva",
    title: "Venta Selectiva",
    subtitle: "Comercialización selectiva de activos residenciales",
    description:
      "Seleccionamos y representamos propiedades residenciales que cumplen con nuestros estándares de arquitectura, ubicación y potencial. Cada activo se trabaja de forma individual con una estrategia de posicionamiento, visibilidad y negociación a medida.",
    href: "/servicios#venta-selectiva",
  },
  {
    id: "gestion-confidencial",
    title: "Gestión Confidencial",
    subtitle: "Transacciones off market y activos discretos",
    description:
      "Gestionamos transacciones off market y activos discretos para clientes que priorizan la confidencialidad sobre la exposición. Trabajamos sin ruido, sin publicaciones innecesarias y sin comprometer la privacidad de ninguna de las partes.",
    href: "/servicios#gestion-confidencial",
  },
  {
    id: "busqueda-a-medida",
    title: "Búsqueda a Medida",
    subtitle: "Representamos al comprador en la búsqueda selectiva de propiedades",
    description:
      "Escuchamos, filtramos y accedemos a activos que no siempre están en el mercado abierto. Nuestro trabajo empieza donde termina la búsqueda convencional: acceso a cartera privada y red de contactos consolidada.",
    href: "/servicios#busqueda-a-medida",
  },
  {
    id: "vision-patrimonial",
    title: "Visión Patrimonial",
    subtitle: "Decisiones inmobiliarias con visión a largo plazo",
    description:
      "Analizamos rentabilidad, evolución de zonas, potencial de revalorización y encaje dentro del patrimonio del cliente. Trabajamos con propietarios e inversores que entienden el real estate como activo.",
    href: "/servicios#vision-patrimonial",
  },
] as const;

export const FEATURED_LOCATIONS = [
  {
    name: "Madrid",
    subtitle: "Chamberí, Salamanca, Retiro, Cortes y Castellana",
    href: "/venta?city=Madrid",
    cityFilter: "Madrid",
    imageUrl: "/images/home/loc-madrid.webp",
    imageAlt:
      "Salón luminoso de arquitectura contemporánea con sofás blancos y ventanales al jardín",
  },
  {
    name: "Boadilla del Monte",
    subtitle: "Las Lomas, Olivar de Mirabal y Bonanza",
    href: "/propiedades-en-venta-en-boadilla-del-monte",
    cityFilter: "Boadilla del Monte",
    imageUrl: "/images/home/loc-boadilla.webp",
    imageAlt:
      "Vivienda unifamiliar contemporánea en hormigón arquitectónico con piscina",
  },
  {
    name: "Pozuelo de Alarcón",
    subtitle: "La Finca, Somosaguas y Monteclaro",
    href: "/venta?city=Pozuelo+de+Alarc%C3%B3n",
    cityFilter: "Pozuelo de Alarcón",
    imageUrl: "/images/home/loc-pozuelo.webp",
    imageAlt:
      "Patio arquitectónico de piedra con lámina de agua y celosía de sombras",
  },
  {
    name: "Urbanizaciones del Noroeste",
    subtitle: "Majadahonda, Monte del Pilar y Las Rozas",
    href: "/venta?city=Noroeste",
    cityFilter: "Noroeste",
    imageUrl: "/images/home/loc-noroeste.webp",
    imageAlt:
      "Residencia moderna de líneas cálidas con grandes ventanales y jardín consolidado",
  },
] as const;

export const TEAM_MEMBERS = [
  {
    name: "Adriana Rocha Küttel",
    role: "Dirección y Asesoramiento Estratégico",
    bio: "Adriana aporta una visión estratégica y estructurada del sector inmobiliario, combinando sensibilidad por el producto con un enfoque riguroso en cada operación. Su trabajo se caracteriza por la atención al detalle, la capacidad de análisis y una gestión cercana y precisa en todo el proceso.",
    imageUrl:
      "https://app-api.paagees.com/uploads/019cb348-7862-761a-90b9-4120825dfb62/general/2026/03/23/ff/019d1a84-8ca2-779a-aa2c-3d099590f7ff.webp",
    imageAlt: "Adriana Rocha Küttel, directora en INMOB",
  },
  {
    name: "Lorena Ribichini",
    role: "Consultora Senior de Propiedades",
    bio: "Especializada en la representación personalizada de compradores y propietarios en el entorno residencial prime del noroeste y centro de Madrid, cuidando cada fase desde la valoración hasta la firma.",
    imageUrl:
      "https://app-api.paagees.com/uploads/019cb348-7862-761a-90b9-4120825dfb62/general/2026/09/02/c0/01a06287-59e4-7754-a8b0-c2762fd133c0.webp",
    imageAlt: "Lorena Ribichini, consultora inmobiliaria en INMOB",
  },
  {
    name: "Sofía Colombo",
    role: "Marketing Editorial y Gestión de Activos",
    bio: "Responsable del posicionamiento editorial, narrativa visual y experiencia de cliente para cada residencia comercializada bajo el estándar curatorial de INMOB.",
    imageUrl:
      "https://app-api.paagees.com/uploads/019cb348-7862-761a-90b9-4120825dfb62/general/2026/04/28/73/019dd5b1-23a6-758a-bed4-6fe0aa264573.webp",
    imageAlt: "Sofía Colombo, equipo INMOB",
  },
] as const;

export const COMPANY_VALUES = [
  {
    name: "Criterio",
    detail: "Selección por calidad, no por volumen",
  },
  {
    name: "Discreción",
    detail: "Procesos cuidados y confidenciales",
  },
  {
    name: "Rigor",
    detail: "Análisis y ejecución precisos",
  },
  {
    name: "Cercanía",
    detail: "Acompañamiento directo y personalizado",
  },
  {
    name: "Visión",
    detail: "Enfoque a medio y largo plazo",
  },
] as const;

const PROJECT_PARTNERS = [
  {
    name: "IGE Homes",
    logoUrl:
      "https://app-api.paagees.com/uploads/019cb348-7862-761a-90b9-4120825dfb62/general/2026/09/02/a5/01a062b8-1cc9-778b-8b64-7e1bf2ddeaa5.webp",
    alt: "Promotora IGE Homes",
  },
  {
    name: "Porcelanosa",
    logoUrl:
      "https://app-api.paagees.com/uploads/019cb348-7862-761a-90b9-4120825dfb62/general/2026/09/02/dd/01a062b8-1cc9-778b-8b64-7b07829d5ddd.webp",
    alt: "Porcelanosa Grupo",
  },
  {
    name: "Cortizo",
    logoUrl:
      "https://app-api.paagees.com/uploads/019cb348-7862-761a-90b9-4120825dfb62/general/2026/09/02/fd/01a062b8-1cc9-778b-8b64-8161c4b3c0fd.webp",
    alt: "Cortizo Sistemas de Aluminio",
  },
];

export const PROJECTS: ProjectDevelopment[] = [
  {
    slug: "villa-mena",
    title: "VILLA MENA",
    location: "Las Lomas · Boadilla del Monte · Madrid",
    delivery: "Q3 2027",
    status: "En ejecución",
    developer: "IGE HOMES",
    plotSize: "3.400 m²",
    builtSize: "+1.000 m²",
    summary:
      "Una residencia magnánima, concebida sobre una parcela de 3.400 m² y con más de 1.000 m² construidos en Las Lomas.",
    description:
      "Su arquitectura contemporánea se abre al exterior para fundirse con las vistas privilegiadas a la sierra. Luz, amplitud, privacidad y serenidad definen una pieza residencial pensada para perdurar en una de las ubicaciones más exclusivas de Las Lomas, Boadilla del Monte.",
    highlights: [
      "Parcela privada de 3.400 m² con orientación privilegiada",
      "Más de 1.000 m² construidos en arquitectura contemporánea",
      "Vistas abiertas hacia la sierra y entorno arbolado",
      "Carpintería minimalista Cortizo y acabados Porcelanosa",
    ],
    heroImage:
      "https://app-api.paagees.com/uploads/019cb348-7862-761a-90b9-4120825dfb62/general/2026/09/02/48/01a06140-ac23-73b6-a083-7be3422f5e48.webp",
    heroAlt:
      "Villa Mena al atardecer con piscina arquitectónica y tumbonas frente a fachada de líneas puras",
    gallery: [
      {
        url: "https://app-api.paagees.com/uploads/019cb348-7862-761a-90b9-4120825dfb62/general/2026/09/02/41/01a06140-ac23-73b6-a083-75c915a67b41.webp",
        alt: "Fachada principal de Villa Mena bajo cielo crepuscular",
      },
      {
        url: "https://app-api.paagees.com/uploads/019cb348-7862-761a-90b9-4120825dfb62/general/2026/09/02/91/01a06140-d3ae-73bf-8408-e00124cd6791.webp",
        alt: "Patio interior y escaleras iluminadas en Villa Mena",
      },
      {
        url: "https://app-api.paagees.com/uploads/019cb348-7862-761a-90b9-4120825dfb62/general/2026/09/02/2b/01a06140-ac23-73b6-a083-7dd4c5fb142b.webp",
        alt: "Piscina alargada y terraza exterior de Villa Mena",
      },
      {
        url: "https://app-api.paagees.com/uploads/019cb348-7862-761a-90b9-4120825dfb62/general/2026/09/02/9a/01a06140-ac23-73b6-a083-82b622181c9a.webp",
        alt: "Vista nocturna del jardín y piscina en Villa Mena",
      },
      {
        url: "https://app-api.paagees.com/uploads/019cb348-7862-761a-90b9-4120825dfb62/general/2026/09/02/f8/01a06140-ac23-73b6-a083-73db2a4b28f8.webp",
        alt: "Acceso de garaje y fachada de entrada de Villa Mena",
      },
    ],
    partners: PROJECT_PARTNERS,
  },
  {
    slug: "villa-izalco",
    title: "VILLA IZALCO",
    location: "Las Lomas · Boadilla del Monte · Madrid",
    delivery: "Q2 2027",
    status: "En ejecución",
    developer: "IGE HOMES",
    plotSize: "2.600 m²",
    builtSize: "~800 m²",
    summary:
      "Una residencia única, concebida sobre una parcela de 2.600 m², con cerca de 800 m² construidos y unos exteriores excepcionales.",
    description:
      "Su arquitectura contemporánea se abre al paisaje, preservando la privacidad y la serenidad que ofrece su privilegiada ubicación en una calle sin salida. Luz, amplitud y calma definen esta propiedad situada en uno de los enclaves más exclusivos de Las Lomas, Boadilla del Monte.",
    highlights: [
      "Parcela privada de 2.600 m² en calle sin salida",
      "Aproximadamente 800 m² construidos con grandes paños acristalados",
      "Exteriores diseñados para la vida al aire libre y piscina privada",
      "Materiales y sistemas de primera línea junto a Porcelanosa y Cortizo",
    ],
    heroImage:
      "https://app-api.paagees.com/uploads/019cb348-7862-761a-90b9-4120825dfb62/general/2026/09/02/bb/01a0630c-fda0-73af-828f-a52174c0cdbb.webp",
    heroAlt:
      "Villa Izalco iluminada al atardecer con camino de losas y arquitectura horizontal",
    gallery: [
      {
        url: "https://app-api.paagees.com/uploads/019cb348-7862-761a-90b9-4120825dfb62/general/2026/09/02/cf/01a0630c-fda0-73af-828f-a95a786ec1cf.webp",
        alt: "Volumen arquitectónico de Villa Izalco de dos plantas al atardecer",
      },
      {
        url: "https://app-api.paagees.com/uploads/019cb348-7862-761a-90b9-4120825dfb62/general/2026/09/02/bb/01a0630c-fda0-73af-828f-a52174c0cdbb.webp",
        alt: "Acceso ajardinado e iluminación exterior de Villa Izalco",
      },
      {
        url: "https://app-api.paagees.com/uploads/019cb348-7862-761a-90b9-4120825dfb62/general/2026/09/02/d2/01a0630c-fda0-73af-828f-a2e436ab81d2.webp",
        alt: "Jardín y piscina de Villa Izalco al atardecer",
      },
      {
        url: "https://app-api.paagees.com/uploads/019cb348-7862-761a-90b9-4120825dfb62/general/2026/09/02/ee/01a0630c-fda0-73af-828f-9ce0849359ee.webp",
        alt: "Piscina rectangular rodeada de porche y grandes ventanales en Villa Izalco",
      },
    ],
    partners: PROJECT_PARTNERS,
  },
];
