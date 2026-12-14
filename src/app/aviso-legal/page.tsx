import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Aviso Legal, Privacidad y Cookies",
  description:
    "Aviso legal, términos de uso, política de privacidad y política de cookies de INMOB (HOSTALNET PROPIEDADES SL).",
  alternates: { canonical: "/aviso-legal" },
};

export default function AvisoLegalPage() {
  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-10">
        <header className="border-b border-[#413040]/12 pb-8">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6c6368]">
            Información regulatoria
          </p>
          <h1 className="mt-2 font-display text-4xl font-medium text-[#413040] sm:text-5xl">
            Aviso legal y políticas de privacidad
          </h1>
        </header>

        <div className="editorial-prose mt-10">
          <section id="aviso" className="scroll-mt-24">
            <h2>Aviso legal y términos de uso</h2>
            <p>
              En este espacio, el usuario podrá encontrar toda la información
              relativa a los términos y condiciones legales que definen las
              relaciones entre los usuarios y nosotros como responsables de esta
              web.
            </p>
            <h3>Condiciones generales de uso</h3>
            <p>
              Las presentes Condiciones Generales regulan el uso (incluyendo el
              mero acceso) de las páginas de la web integrantes de{" "}
              <strong>inmobhomes.com</strong>, incluidos los contenidos y
              servicios puestos a disposición en ellas.
            </p>
            <h3>Compromisos y obligaciones</h3>
            <p>
              El acceso a la presente web no supone, en modo alguno, el inicio de
              una relación comercial con inmobhomes.com. Queda prohibido el uso
              de la web con fines ilícitos o lesivos, o que puedan causar
              perjuicio o impedir el normal funcionamiento del sitio web.
            </p>
            <h3>Propiedad intelectual e industrial</h3>
            <p>
              Quedan expresamente prohibidas la reproducción, la distribución y
              la comunicación pública de la totalidad o parte de los contenidos
              de esta página web, con fines comerciales, en cualquier soporte y
              por cualquier medio técnico, sin la autorización de{" "}
              {SITE_CONFIG.contact.legalName}.
            </p>
            <h3>Ley aplicable y jurisdicción</h3>
            <p>
              Con carácter general las relaciones entre inmobhomes.com y los
              usuarios de sus servicios telemáticos se encuentran sometidas a la
              legislación y jurisdicción españolas.
            </p>
          </section>

          <section id="privacidad" className="mt-14 scroll-mt-24 border-t border-[#413040]/12 pt-10">
            <h2>Política de Privacidad</h2>
            <h3>Responsable del tratamiento</h3>
            <p>
              <strong>Identidad:</strong> {SITE_CONFIG.contact.legalName}
              <br />
              <strong>Domicilio social:</strong>{" "}
              {SITE_CONFIG.contact.streetAddress},{" "}
              {SITE_CONFIG.contact.postalCode},{" "}
              {SITE_CONFIG.contact.locality}, {SITE_CONFIG.contact.country}
              <br />
              <strong>NIF:</strong> {SITE_CONFIG.contact.taxId}
              <br />
              <strong>Teléfono:</strong> {SITE_CONFIG.contact.phone}
              <br />
              <strong>Correo electrónico:</strong> {SITE_CONFIG.contact.email}
            </p>
            <h3>Finalidades del tratamiento</h3>
            <p>
              En cumplimiento del Reglamento Europeo 2016/679 General de
              Protección de Datos (RGPD), trataremos los datos facilitados para
              gestionar las solicitudes de información, asesoramiento
              inmobiliario o suscripción solicitadas a través de la web o
              correo electrónico, así como para dar cumplimiento a las
              obligaciones legalmente establecidas.
            </p>
            <h3>Derechos del interesado</h3>
            <p>
              El usuario puede ejercitar en todo momento sus derechos de acceso,
              rectificación, supresión, oposición, limitación y portabilidad
              dirigiendo una comunicación por escrito a{" "}
              <a href={`mailto:${SITE_CONFIG.contact.email}`}>
                {SITE_CONFIG.contact.email}
              </a>
              .
            </p>
          </section>

          <section id="cookies" className="mt-14 scroll-mt-24 border-t border-[#413040]/12 pt-10">
            <h2>Política de Cookies</h2>
            <p>
              Esta aplicación prioriza la privacidad del visitante y únicamente
              emplea almacenamiento local técnico en el navegador (como la lista
              de propiedades guardadas en favoritos) necesario para ofrecer las
              funcionalidades solicitadas expresamente por el usuario.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
