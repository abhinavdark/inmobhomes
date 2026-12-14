import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";
import { InquiryForm } from "@/components/InquiryForm";
import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacta con el equipo de INMOB en Urbanización Las Lomas, Boadilla del Monte, Madrid. Teléfono, WhatsApp y correo electrónico.",
  alternates: { canonical: "/contacto" },
};

export default function ContactoPage() {
  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <header className="max-w-3xl border-b border-[#413040]/12 pb-8">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6c6368]">
            Atención directa
          </p>
          <h1 className="mt-2 font-display text-4xl font-medium text-[#413040] sm:text-5xl">
            Contacta con nosotros
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#554f52]">
            Estamos aquí para ayudarte. Rellena el formulario o ponte en
            contacto directamente con nuestra oficina en Las Lomas.
          </p>
        </header>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <div className="border border-[#413040]/12 bg-[#f0eeeb] p-7 sm:p-9">
              <h2 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#413040]">
                Oficina INMOB
              </h2>
              <ul className="mt-6 space-y-5 text-sm text-[#1c1a1b]">
                <li className="flex items-start gap-3">
                  <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#413040]" />
                  <div>
                    <p className="font-medium">
                      {SITE_CONFIG.contact.officeLabel}
                    </p>
                    <p className="text-[#554f52]">
                      {SITE_CONFIG.contact.streetAddress},{" "}
                      {SITE_CONFIG.contact.postalCode}
                    </p>
                    <p className="text-[#554f52]">
                      {SITE_CONFIG.contact.cityLabel}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#413040]" />
                  <div className="space-y-1">
                    <p>
                      <a
                        href={SITE_CONFIG.contact.landlineHref}
                        className="font-medium hover:text-[#413040] hover:underline underline-offset-4"
                      >
                        {SITE_CONFIG.contact.landline}
                      </a>
                    </p>
                    <p>
                      <a
                        href={SITE_CONFIG.contact.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#44594e] hover:underline underline-offset-4"
                      >
                        {SITE_CONFIG.contact.phone} (WhatsApp)
                      </a>
                    </p>
                  </div>
                </li>

                <li className="flex items-center gap-3">
                  <MailIcon className="h-4 w-4 shrink-0 text-[#413040]" />
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="font-medium hover:text-[#413040] hover:underline underline-offset-4"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </li>
              </ul>

              <div className="mt-7 border-t border-[#413040]/12 pt-5 text-xs text-[#554f52]">
                <p className="font-semibold uppercase tracking-[0.14em] text-[#413040]">
                  Horario de atención
                </p>
                <p className="mt-2">{SITE_CONFIG.contact.hoursWeekday}</p>
                <p className="mt-1">{SITE_CONFIG.contact.hoursSaturday}</p>
              </div>
            </div>
          </div>

          <div className="border border-[#413040]/14 bg-white p-6 sm:p-10 lg:col-span-7">
            <h2 className="font-display text-2xl font-medium text-[#413040]">
              Envíanos tu consulta
            </h2>
            <p className="mt-2 text-sm text-[#554f52]">
              Indícanos en qué propiedad o servicio estás interesado y te
              responderemos a la mayor brevedad.
            </p>
            <div className="mt-6">
              <InquiryForm
                mode="contact"
                contextTitle="Contacto Directo — INMOB Homes"
                submitLabel="Preparar consulta"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
