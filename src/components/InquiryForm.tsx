"use client";

import { useState } from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/site";
import { CheckIcon, MailIcon, PhoneIcon } from "@/components/Icons";

interface InquiryFormProps {
  contextTitle?: string;
  defaultMessage?: string;
  submitLabel?: string;
  mode?: "contact" | "property" | "valuation" | "private-access" | "project";
}

export function InquiryForm({
  contextTitle,
  defaultMessage = "",
  submitLabel = "Preparar consulta",
  mode = "contact",
}: InquiryFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [locationOrCriteria, setLocationOrCriteria] = useState("");
  const [message, setMessage] = useState(defaultMessage);
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [showRgpdDetail, setShowRgpdDetail] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [prepared, setPrepared] = useState(false);
  const [copied, setCopied] = useState(false);

  const buildSummary = () => {
    const lines = [
      contextTitle ? `Asunto: ${contextTitle}` : `Consulta web INMOB (${mode})`,
      `Nombre: ${name.trim()}`,
      `Email: ${email.trim()}`,
      phone.trim() ? `Teléfono: ${phone.trim()}` : null,
      locationOrCriteria.trim()
        ? `${mode === "valuation" ? "Ubicación de la propiedad" : "Preferencias / Zona"}: ${locationOrCriteria.trim()}`
        : null,
      message.trim() ? `Mensaje:\n${message.trim()}` : null,
    ].filter(Boolean);
    return lines.join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError("Por favor, indique su nombre y correo electrónico.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Introduzca una dirección de correo electrónico válida.");
      return;
    }
    if (!acceptedPrivacy) {
      setError(
        "Debe aceptar la política de privacidad para preparar su solicitud."
      );
      return;
    }
    setError(null);
    setPrepared(true);
  };

  const summaryText = buildSummary();
  const mailtoHref = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
    contextTitle || "Solicitud de información — INMOB Homes"
  )}&body=${encodeURIComponent(summaryText)}`;
  const whatsappHref = `${SITE_CONFIG.contact.whatsappHref}?text=${encodeURIComponent(
    summaryText
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  if (prepared) {
    return (
      <div className="border border-[#44594e]/35 bg-[#f0eeeb] p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-[#44594e] text-white">
            <CheckIcon className="h-4 w-4" />
          </span>
          <div>
            <h3 className="font-display text-2xl font-medium text-[#413040]">
              Solicitud lista para envío directo
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#554f52]">
              Este sitio estático no utiliza un servidor automático de correo en
              segundo plano. Puede enviar su consulta directamente al equipo de
              INMOB mediante su cliente de correo o WhatsApp con los datos ya
              cumplimentados.
            </p>
          </div>
        </div>

        <pre className="mt-5 whitespace-pre-wrap border border-[#413040]/12 bg-white p-4 font-editorial-sans text-xs leading-relaxed text-[#1c1a1b]">
          {summaryText}
        </pre>

        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 bg-[#413040] px-5 py-3 text-xs font-medium tracking-[0.14em] uppercase text-white transition-colors hover:bg-[#2e202d]"
          >
            <MailIcon className="h-4 w-4" />
            <span>Enviar por correo</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#44594e] px-5 py-3 text-xs font-medium tracking-[0.14em] uppercase text-white transition-colors hover:bg-[#37483f]"
          >
            <PhoneIcon className="h-4 w-4" />
            <span>Abrir en WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 border border-[#413040]/25 bg-white px-4 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#413040] transition-colors hover:border-[#413040] cursor-pointer"
          >
            {copied ? "Copiado" : "Copiar texto"}
          </button>
          <button
            type="button"
            onClick={() => setPrepared(false)}
            className="px-3 py-3 text-xs font-medium tracking-[0.12em] uppercase text-[#6c6368] underline underline-offset-4 hover:text-[#413040] cursor-pointer"
          >
            Editar datos
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {error ? (
        <div
          role="alert"
          className="border border-[#413040] bg-[#413040]/5 px-4 py-3 text-sm text-[#413040]"
        >
          {error}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`name-${mode}`}
            className="mb-1.5 block text-xs font-medium tracking-[0.12em] uppercase text-[#554f52]"
          >
            Nombre y apellidos *
          </label>
          <input
            id={`name-${mode}`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Su nombre completo"
            className="w-full border border-[#413040]/20 bg-white px-3.5 py-2.5 text-sm text-[#1c1a1b] placeholder:text-[#6c6368]/60 focus:border-[#413040]"
          />
        </div>

        <div>
          <label
            htmlFor={`email-${mode}`}
            className="mb-1.5 block text-xs font-medium tracking-[0.12em] uppercase text-[#554f52]"
          >
            Correo electrónico *
          </label>
          <input
            id={`email-${mode}`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nombre@correo.com"
            className="w-full border border-[#413040]/20 bg-white px-3.5 py-2.5 text-sm text-[#1c1a1b] placeholder:text-[#6c6368]/60 focus:border-[#413040]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`phone-${mode}`}
            className="mb-1.5 block text-xs font-medium tracking-[0.12em] uppercase text-[#554f52]"
          >
            Teléfono
          </label>
          <input
            id={`phone-${mode}`}
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+34 600 000 000"
            className="w-full border border-[#413040]/20 bg-white px-3.5 py-2.5 text-sm text-[#1c1a1b] placeholder:text-[#6c6368]/60 focus:border-[#413040]"
          />
        </div>

        {mode === "valuation" || mode === "private-access" ? (
          <div>
            <label
              htmlFor={`criteria-${mode}`}
              className="mb-1.5 block text-xs font-medium tracking-[0.12em] uppercase text-[#554f52]"
            >
              {mode === "valuation"
                ? "Ubicación del inmueble"
                : "Zonas o tipología de interés"}
            </label>
            <input
              id={`criteria-${mode}`}
              type="text"
              value={locationOrCriteria}
              onChange={(e) => setLocationOrCriteria(e.target.value)}
              placeholder={
                mode === "valuation"
                  ? "Ej. Las Lomas, Boadilla del Monte"
                  : "Ej. Villa en Boadilla / Pozuelo"
              }
              className="w-full border border-[#413040]/20 bg-white px-3.5 py-2.5 text-sm text-[#1c1a1b] placeholder:text-[#6c6368]/60 focus:border-[#413040]"
            />
          </div>
        ) : null}
      </div>

      <div>
        <label
          htmlFor={`message-${mode}`}
          className="mb-1.5 block text-xs font-medium tracking-[0.12em] uppercase text-[#554f52]"
        >
          Mensaje
        </label>
        <textarea
          id={`message-${mode}`}
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Cuéntenos cómo podemos ayudarle..."
          className="w-full border border-[#413040]/20 bg-white px-3.5 py-2.5 text-sm text-[#1c1a1b] placeholder:text-[#6c6368]/60 focus:border-[#413040]"
        />
      </div>

      <div className="space-y-2 pt-1">
        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#554f52] cursor-pointer">
          <input
            type="checkbox"
            checked={acceptedPrivacy}
            onChange={(e) => setAcceptedPrivacy(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-[#413040]"
          />
          <span>
            Acepto la{" "}
            <Link
              href="/aviso-legal#privacidad"
              className="text-[#413040] underline underline-offset-2"
            >
              Política de Privacidad
            </Link>{" "}
            y el tratamiento de mis datos conforme al Reglamento (UE) 2016/679
            (RGPD).
          </span>
        </label>

        <button
          type="button"
          onClick={() => setShowRgpdDetail((s) => !s)}
          className="text-[11px] tracking-[0.06em] text-[#6c6368] underline underline-offset-2 hover:text-[#413040] cursor-pointer"
        >
          {showRgpdDetail
            ? "Ocultar información básica RGPD"
            : "+ Información básica sobre protección de datos"}
        </button>

        {showRgpdDetail ? (
          <div className="border border-[#413040]/12 bg-[#f0eeeb] p-3.5 text-[11px] leading-relaxed text-[#554f52]">
            <p>
              <strong>Responsable:</strong> {SITE_CONFIG.contact.legalName}{" "}
              (INMOB).
            </p>
            <p>
              <strong>Finalidad:</strong> Gestión de solicitudes de información
              realizadas a través de la web o correo electrónico.
            </p>
            <p>
              <strong>Legitimación:</strong> Consentimiento expreso del
              interesado.
            </p>
            <p>
              <strong>Derechos:</strong> Acceso, rectificación, supresión,
              oposición y portabilidad en {SITE_CONFIG.contact.email}.
            </p>
          </div>
        ) : null}
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center bg-[#6e7362] px-6 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-white transition-colors hover:bg-[#5c6152] sm:w-auto cursor-pointer"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
