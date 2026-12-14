import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG, SPECIALIZATIONS } from "@/data/site";
import { InquiryForm } from "@/components/InquiryForm";
import { ArrowRightIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Representación de propiedades, búsqueda a medida, visión patrimonial y gestión confidencial off market en Madrid.",
  alternates: { canonical: "/servicios" },
};

const FULL_SERVICES = [
  {
    id: "venta-selectiva",
    eyebrow: "Representación de propiedades",
    title: "Venta Selectiva",
    paragraphs: [
      "Seleccionamos y representamos propiedades residenciales que cumplen con nuestros estándares de arquitectura, ubicación y potencial.",
      "Cada activo se trabaja de forma individual. Definimos una estrategia de posicionamiento, visibilidad y negociación acorde a la naturaleza de la propiedad — no a un protocolo estándar.",
      "Priorizamos procesos cuidados, exposición controlada y una interlocución directa con perfiles cualificados. Porque el comprador adecuado no siempre es el primero en aparecer.",
    ],
  },
  {
    id: "busqueda-a-medida",
    eyebrow: "Personal Shopper Inmobiliario",
    title: "Búsqueda a Medida",
    paragraphs: [
      "Representamos al comprador en la búsqueda selectiva de propiedades. Escuchamos, filtramos y accedemos a activos que no siempre están en el mercado abierto.",
      "Nuestro trabajo empieza donde termina la búsqueda convencional. Acceso a cartera privada, red de contactos consolidada y capacidad de identificar oportunidades antes de que sean públicas.",
      "No presentamos opciones. Presentamos la opción correcta.",
    ],
  },
  {
    id: "vision-patrimonial",
    eyebrow: "Asesoramiento estratégico",
    title: "Visión Patrimonial",
    paragraphs: [
      "Acompañamos decisiones inmobiliarias con perspectiva a largo plazo. No desde la urgencia de la operación, sino desde el valor que esa operación tiene dentro de un plan más amplio.",
      "Analizamos rentabilidad, evolución de zonas, potencial de revalorización y encaje dentro del patrimonio del cliente. Trabajamos con propietarios e inversores que entienden el real estate como activo, no solo como vivienda.",
      "Porque la mejor operación no siempre es la más rápida. Es la más fundamentada.",
    ],
  },
  {
    id: "gestion-confidencial",
    eyebrow: "Operaciones Off Market",
    title: "Gestión Confidencial",
    paragraphs: [
      "Gestionamos transacciones off market y activos discretos para clientes que priorizan la confidencialidad sobre la exposición.",
      "Trabajamos sin ruido. Sin publicaciones innecesarias, sin intermediarios superfluos, sin procesos que comprometan la privacidad de ninguna de las partes.",
      "La discreción no es un extra en INMŌB. Es parte del servicio desde el primer momento.",
    ],
  },
];

export default function ServiciosPage() {
  return (
    <>
      <section className="relative flex min-h-[52svh] items-end overflow-hidden bg-[#1c1a1b] pt-28 pb-14">
        <Image
          src={SITE_CONFIG.heroImages.serviciosHero}
          alt={SITE_CONFIG.heroImages.serviciosHeroAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1c1a1b]/85 via-[#2e202d]/45 to-[#1c1a1b]/40"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 text-white">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#e8e4dc]">
            Servicios INMOB
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-medium leading-tight sm:text-5xl">
            Representación, búsqueda y asesoramiento inmobiliario desde el
            criterio.
          </h1>
          <p className="mt-4 max-w-xl text-base text-[#e8e4dc]">
            Cada servicio que ofrecemos parte de una misma premisa: entender
            bien antes de actuar.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="divide-y divide-[#413040]/12 border-y border-[#413040]/12">
            {FULL_SERVICES.map((srv) => (
              <article
                key={srv.id}
                id={srv.id}
                className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:py-16 scroll-mt-24"
              >
                <div className="lg:col-span-5">
                  <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6c6368]">
                    {srv.eyebrow}
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-medium text-[#413040] sm:text-4xl">
                    {srv.title}
                  </h2>
                </div>
                <div className="space-y-4 text-base leading-relaxed text-[#1c1a1b] lg:col-span-7 max-w-[65ch]">
                  {srv.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      className={
                        idx === srv.paragraphs.length - 1
                          ? "font-medium text-[#413040]"
                          : "text-[#554f52]"
                      }
                    >
                      {p}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Seller Callout */}
      <section className="relative overflow-hidden bg-[#44594e] py-16 text-white sm:py-20">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-10">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#e8e4dc]">
              Propietarios
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
              Vende tu casa con nosotros
            </h2>
            <p className="mt-2 text-base text-[#e8e4dc]">
              Nuestro equipo está listo para ayudarte con una estrategia a
              medida.
            </p>
          </div>
          <Link
            href="/vender"
            className="inline-flex items-center gap-2 bg-[#e8e4dc] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#413040] transition-colors hover:bg-white"
          >
            <span>Solicitar valoración</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Contact section */}
      <section className="bg-[#f0eeeb] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6c6368]">
                Atención personalizada
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium text-[#413040] sm:text-4xl">
                Contacta con nosotros
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#554f52]">
                Estamos aquí para ayudarte. Rellena el formulario y te
                responderemos lo antes posible.
              </p>
              <div className="mt-8 space-y-2 text-sm text-[#554f52]">
                <p className="font-semibold text-[#413040]">
                  {SPECIALIZATIONS.length} áreas de especialización
                </p>
                <p>
                  {SITE_CONFIG.contact.officeLabel} ·{" "}
                  {SITE_CONFIG.contact.cityLabel}
                </p>
                <p>{SITE_CONFIG.contact.hoursWeekday}</p>
              </div>
            </div>
            <div className="border border-[#413040]/12 bg-white p-6 sm:p-10 lg:col-span-7">
              <InquiryForm
                mode="contact"
                contextTitle="Consulta sobre Servicios INMOB"
                submitLabel="Preparar consulta"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
