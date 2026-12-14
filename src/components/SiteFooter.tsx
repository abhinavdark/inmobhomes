import Link from "next/link";
import { SITE_CONFIG } from "@/data/site";
import { InmobWordmark, MailIcon, MapPinIcon, PhoneIcon } from "@/components/Icons";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[#413040]/15 bg-[#e8e4dc] text-[#1c1a1b]">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-block text-[#413040]"
            >
              <InmobWordmark />
              <span className="sr-only"> — Inicio</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#554f52]">
              Propiedades residenciales seleccionadas, operaciones off market y
              asesoramiento inmobiliario estratégico en las zonas residenciales
              más consolidadas de Madrid.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-xs font-medium tracking-[0.12em] uppercase text-[#413040]">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:underline"
              >
                Instagram
              </a>
              <a
                href={SITE_CONFIG.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:underline"
              >
                LinkedIn
              </a>
              <a
                href={SITE_CONFIG.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:underline"
              >
                YouTube
              </a>
              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:underline"
              >
                Facebook
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#413040]">
              Encuéntranos
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-[#1c1a1b]">
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#413040]" />
                <span>
                  {SITE_CONFIG.contact.officeLabel}
                  <br />
                  {SITE_CONFIG.contact.streetAddress},{" "}
                  {SITE_CONFIG.contact.postalCode}
                  <br />
                  {SITE_CONFIG.contact.cityLabel}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneIcon className="h-4 w-4 shrink-0 text-[#413040]" />
                <a
                  href={SITE_CONFIG.contact.landlineHref}
                  className="hover:text-[#413040] hover:underline underline-offset-4"
                >
                  {SITE_CONFIG.contact.landline}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneIcon className="h-4 w-4 shrink-0 text-[#413040]" />
                <a
                  href={SITE_CONFIG.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#413040] hover:underline underline-offset-4"
                >
                  {SITE_CONFIG.contact.phone} (WhatsApp)
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MailIcon className="h-4 w-4 shrink-0 text-[#413040]" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-[#413040] hover:underline underline-offset-4"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="pt-1 text-xs text-[#554f52]">
                <p>{SITE_CONFIG.contact.hoursWeekday}</p>
                <p>{SITE_CONFIG.contact.hoursSaturday}</p>
              </li>
            </ul>
          </div>

          {/* Empresa */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#413040]">
              Empresa
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/venta"
                  className="hover:text-[#413040] hover:underline underline-offset-4"
                >
                  Propiedades en Venta
                </Link>
              </li>
              <li>
                <Link
                  href="/alquiler"
                  className="hover:text-[#413040] hover:underline underline-offset-4"
                >
                  Alquiler
                </Link>
              </li>
              <li>
                <Link
                  href="/private-access"
                  className="hover:text-[#413040] hover:underline underline-offset-4"
                >
                  Colección Off Market
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="hover:text-[#413040] hover:underline underline-offset-4"
                >
                  INMOB Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/conocenos"
                  className="hover:text-[#413040] hover:underline underline-offset-4"
                >
                  Conócenos
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios"
                  className="hover:text-[#413040] hover:underline underline-offset-4"
                >
                  Servicios
                </Link>
              </li>
              <li>
                <Link
                  href="/vender"
                  className="hover:text-[#413040] hover:underline underline-offset-4"
                >
                  Vender
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-[#413040] hover:underline underline-offset-4"
                >
                  Journal
                </Link>
              </li>
              <li>
                <Link
                  href="/contacto"
                  className="hover:text-[#413040] hover:underline underline-offset-4"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Zonas */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#413040]">
              Zonas & Legal
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/propiedades-en-venta-en-boadilla-del-monte"
                  className="hover:text-[#413040] hover:underline underline-offset-4"
                >
                  Venta en Boadilla del Monte
                </Link>
              </li>
              <li>
                <Link
                  href="/venta?city=Madrid"
                  className="hover:text-[#413040] hover:underline underline-offset-4"
                >
                  Propiedades en Madrid
                </Link>
              </li>
              <li>
                <Link
                  href="/venta?city=Pozuelo+de+Alarc%C3%B3n"
                  className="hover:text-[#413040] hover:underline underline-offset-4"
                >
                  Pozuelo de Alarcón
                </Link>
              </li>
              <li className="pt-2 border-t border-[#413040]/12">
                <Link
                  href="/aviso-legal#aviso"
                  className="hover:text-[#413040] hover:underline underline-offset-4"
                >
                  Aviso Legal
                </Link>
              </li>
              <li>
                <Link
                  href="/aviso-legal#privacidad"
                  className="hover:text-[#413040] hover:underline underline-offset-4"
                >
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link
                  href="/aviso-legal#cookies"
                  className="hover:text-[#413040] hover:underline underline-offset-4"
                >
                  Política de Cookies
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[#413040]/15 pt-8 text-xs text-[#554f52] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName} Homes ·{" "}
            {SITE_CONFIG.contact.legalName} (NIF {SITE_CONFIG.contact.taxId})
          </p>
          <p>Urbanización Las Lomas · Boadilla del Monte, Madrid</p>
        </div>
      </div>
    </footer>
  );
}
